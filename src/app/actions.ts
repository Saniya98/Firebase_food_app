
'use server';

import { z } from 'zod';
import { createUserWithEmailAndPassword, signInWithEmailAndPassword } from 'firebase/auth';
import { auth } from '@/lib/firebase';

const signupSchema = z.object({
  firstName: z.string().min(1, { message: "First name is required." }),
  lastName: z.string().min(1, { message: "Last name is required." }),
  email: z.string().email({ message: "Invalid email address." }),
  password: z.string().min(8, { message: "Password must be at least 8 characters." }),
});

const loginSchema = z.object({
  email: z.string().email({ message: "Invalid email address." }),
  password: z.string().min(1, { message: "Password is required." }),
});

export async function signup(values: z.infer<typeof signupSchema>) {
  // This is a server action, so it will only run on the server
  // and has access to environment variables.
  try {
    const userCredential = await createUserWithEmailAndPassword(auth, values.email, values.password);
    // You can add additional logic here, like saving user details to a database.
    return { success: true, userId: userCredential.user.uid };
  } catch (error: any) {
    // Firebase provides detailed error messages.
    return { success: false, error: error.message };
  }
}

export async function login(values: z.infer<typeof loginSchema>) {
  try {
    const userCredential = await signInWithEmailAndPassword(auth, values.email, values.password);
    return { success: true, userId: userCredential.user.uid };
  } catch (error: any) {
    return { success: false, error: error.message };
  }
}
