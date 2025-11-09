import {
  getFirestore,
  collection,
  addDoc,
  updateDoc,
  doc,
  deleteDoc,
  getDocs,
  query,
  where,
} from "firebase/firestore";
import {
  getAuth,
  createUserWithEmailAndPassword,
  sendPasswordResetEmail,
  fetchSignInMethodsForEmail,
} from "firebase/auth";
import app from "../firebase/config.js";

const db = getFirestore(app);
const auth = getAuth(app);

export const addUsuarioToFirebase = async (usuario: {
  Nombre: string;
  Email: string;
  TipoUsuario: "Estudiante" | "Profesor" | "Secretaria" | "Administrativo";
}) => {
  const userCredential = await createUserWithEmailAndPassword(
    auth,
    usuario.Email,
    "123456" 
  );
  const user = userCredential.user;

  await sendPasswordResetEmail(auth, usuario.Email);

  await addDoc(collection(db, "usuarios"), {
    uid: user.uid,
    Nombre: usuario.Nombre,
    Email: usuario.Email,
    TipoUsuario: usuario.TipoUsuario,
  });
};

export const addTecnicoToFirebase = async (tecnico: {
  Nombre: string;
  Especialidad: string;
  Email: string;
  Calificacion: number;
  ID_tecnico?: number;
}) => {
  try {
    let uid;

    const signInMethods = await fetchSignInMethodsForEmail(auth, tecnico.Email);

    if (signInMethods.length > 0) {
      console.log("El email ya está registrado en Firebase Authentication");
      uid = `existing-${tecnico.Email.replace(/[.@]/g, "_")}`;
    } else {
      try {
        const userCredential = await createUserWithEmailAndPassword(
          auth,
          tecnico.Email,
          "123456"
        );
        uid = userCredential.user.uid;

        await sendPasswordResetEmail(auth, tecnico.Email);
        console.log("Cuenta creada y correo de restablecimiento enviado");
      } catch (authError: any) {
        console.error("Error al crear cuenta de autenticación:", authError);
        uid = `error-${tecnico.Email.replace(/[.@]/g, "_")}`;
        throw authError;
      }
    }

    const docRef = await addDoc(collection(db, "tecnicos"), {
      uid: uid, 
      Nombre: tecnico.Nombre,
      Especialidad: tecnico.Especialidad,
      Email: tecnico.Email,
      Calificacion: tecnico.Calificacion,
      ID_tecnico: tecnico.ID_tecnico || null,
      createdAt: new Date(),
      role: "tecnico", 
    });

    console.log("Técnico agregado a Firestore con ID:", docRef.id);
    return docRef.id;
  } catch (error: any) {
    console.error("Error al agregar técnico a Firebase:", error);

    if (error.code === "auth/invalid-email") {
      throw new Error("El correo electrónico tiene un formato inválido");
    } else if (error.code === "auth/weak-password") {
      throw new Error("La contraseña es demasiado débil");
    } else {
      throw error;
    }
  }
};

export const updateTecnicoInFirebase = async (tecnico: {
  Nombre: string;
  Especialidad: string;
  Email: string;
  Calificacion: number;
  ID_tecnico: number;
}) => {
  try {
    const tecnicosRef = collection(db, "tecnicos");
    const q = query(tecnicosRef, where("ID_tecnico", "==", tecnico.ID_tecnico));
    const querySnapshot = await getDocs(q);

    if (querySnapshot.empty) {
      console.error("No se encontró el técnico en Firestore");
      console.log("Intentando crear un nuevo técnico en Firebase...");

      await addTecnicoToFirebase(tecnico);
      return;
    }

    const tecnicoData = querySnapshot.docs[0].data();

    if (tecnicoData.Email !== tecnico.Email) {
      console.log(
        "Email del técnico ha cambiado, nota: no se puede actualizar email en Firebase Auth directamente"
      );
    }

    const docRef = doc(db, "tecnicos", querySnapshot.docs[0].id);
    await updateDoc(docRef, {
      Nombre: tecnico.Nombre,
      Especialidad: tecnico.Especialidad,
      Email: tecnico.Email,
      Calificacion: tecnico.Calificacion,
      updatedAt: new Date(),
    });

    console.log("Técnico actualizado en Firestore");
  } catch (error) {
    console.error("Error al actualizar técnico en Firestore:", error);
    throw error;
  }
};

export const deleteTecnicoFromFirebase = async (idTecnico: number) => {
  try {
    const tecnicosRef = collection(db, "tecnicos");
    const q = query(tecnicosRef, where("ID_tecnico", "==", idTecnico));
    const querySnapshot = await getDocs(q);

    if (querySnapshot.empty) {
      console.error("No se encontró el técnico en Firestore");
      return;
    }

    const tecnicoDoc = querySnapshot.docs[0];
    const tecnicoData = tecnicoDoc.data();

    const docRef = doc(db, "tecnicos", tecnicoDoc.id);
    await deleteDoc(docRef);
    console.log("Técnico eliminado de Firestore");

    console.log(
      "Nota: La cuenta de autenticación asociada debe ser eliminada desde el backend o por un administrador"
    );
  } catch (error) {
    console.error("Error al eliminar técnico de Firestore:", error);
    throw error;
  }
};
