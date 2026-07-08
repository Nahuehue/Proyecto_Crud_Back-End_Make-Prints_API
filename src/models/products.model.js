import { db } from '../config/firebase.js';
import { collection, getDocs, getDoc, doc, addDoc, deleteDoc } from 'firebase/firestore';

// conexion a la coleccion de firestore
const productsCollection = collection(db, 'products');

export const ProductsModel = {
    // saca todos los documentos de la base
    getAll: async () => {
        const snapshot = await getDocs(productsCollection);
        return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    },

    // busca un documento especifico por id
    getById: async (id) => {
        const docRef = doc(db, 'products', id);
        const docSnap = await getDoc(docRef);
        
        if (docSnap.exists()) {
            return { id: docSnap.id, ...docSnap.data() };
        } else {
            return null;
        }
    },

    // mete el nuevo producto en firestore
    create: async (productData) => {
        const docRef = await addDoc(productsCollection, productData);
        return { id: docRef.id, ...productData };
    },

    // elimina el producto de la base de datos
    delete: async (id) => {
        const docRef = doc(db, 'products', id);
        await deleteDoc(docRef);
        return { id };
    }
};