
'use server';

import { z } from 'zod';
import { createUserWithEmailAndPassword, signInWithEmailAndPassword } from 'firebase/auth';
import { auth } from '@/lib/firebase';
import { redirect } from 'next/navigation';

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
  try {
    await createUserWithEmailAndPassword(auth, values.email, values.password);
  } catch (error: any) {
    return { success: false, error: error.message };
  }

  redirect('/');
}

export async function login(values: z.infer<typeof loginSchema>) {
  try {
    await signInWithEmailAndPassword(auth, values.email, values.password);
  } catch (error: any) {
    return { success: false, error: error.message };
  }

  redirect('/');
}
