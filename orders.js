
import { db } from "./firebase.js";

import {
    collection,
    addDoc,
    serverTimestamp
} from "https://www.gstatic.com/firebasejs/11.0.0/firebase-firestore.js";

// Save a demonstration order
export async function saveDemoOrder(orderDetails) {
    try {
        const order = {
            package: orderDetails.package,
            price: orderDetails.price,
            status: "Demo - Not Paid",
            createdAt: serverTimestamp()
        };

        const docRef = await addDoc(
            collection(db, "demoOrders"),
            order
        );

        return {
            success: true,
            orderId: docRef.id
        };

    } catch (error) {
        console.error("Order error:", error);

        return {
            success: false
        };
    }
}
