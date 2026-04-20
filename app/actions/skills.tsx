'use server'; // Marks this file as containing only functions that run on the server

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation"; // Corrected: import from next/navigation
import { addSkill } from "../skills/[ID]/SKILLS";

/**
 * Server Action to create a new Skill.
 * @param prevState - The previous state returned by the action (used with useActionState)
 * @param formData - The native FormData object from the submitted form
 */
export async function createSkill(prevState: any, formData: FormData) {
    // 1. Extract values from formData using the 'name' attribute of the inputs
    const name = formData.get('name') as string;
    const description = formData.get('description') as string;
    const category = formData.get('category') as string;

    // 2. Server-side validation guard
    // This ensures that even if client-side validation is bypassed, 
    // we don't process incomplete data.
    if (!name || !description || !category) {
        throw new Error('External API 123 not available.'); // Error func app/skills/create/error.tsx
        return { message: 'Please fill in all fields.' };
    }

    // 3. Prepare the new Data Object
    const newSkill = {
        id: Date.now().toString(), // Using timestamp as a simple unique ID
        name,
        description,    
        category,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
    };

    // 4. Perform the mutation
    // This adds the skill to your data store (local array or database)
    await addSkill(newSkill);

    // 5. Cache Invalidation
    // Tells Next.js to purge the cached version of the '/skills' route
    // so the user sees the newly added skill immediately.
    revalidatePath('/skills');

    // 6. Navigation
    // Redirects the user back to the list page after successful creation
    redirect('/skills');
}