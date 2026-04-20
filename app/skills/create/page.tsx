'use client'; // This directive is required because useActionState is a React Hook

import { createSkill } from "@/app/actions/skills";
import { useActionState } from "react";

// The starting data for our form's state. 
// This matches the structure of what the Server Action returns.
const initialState = {
    message: '',
}

export default function NewSkillPage() {
    /**
     * useActionState breakdown:
     * 1. createSkill: The "Server Action" function that will process our data.
     * 2. initialState: What 'state' should be before any submission happens.
     * * Returns:
     * - state: The current value returned by the action (initially initialState).
     * - formAction: A modified version of your action to put in the <form> tag.
     * - pending: A boolean that React toggles to 'true' automatically during the server request.
     */
    const [state, formAction, pending] = useActionState(createSkill, initialState);

    return (
        /* We pass the 'formAction' from the hook here. 
           React now tracks this form's submission status automatically.
        */
        <form action={formAction} className="p-4 form flex flex-col gap-4 max-w-md mx-auto">
            {/* IMPORTANT: The 'name' attributes must match what 
                formData.get('name') looks for in your Server Action.
            */}
            <input placeholder="Skill Name" name="name" className="input input-bordered w-full" />
            <textarea placeholder="Skill Description"
                name="description" 
                rows={3} 
                className="input input-bordered w-full"
            />
            <input placeholder="Skill Category" name="category" className="input input-bordered w-full" />

            {/* Display the message returned by the server.
                If the server returns { message: 'Error!' }, it appears here.
                'aria-live' tells screen readers to announce this change.
            */}
            <p aria-live="polite" className="text-red-500">
                {state?.message}
            </p>

            {/* We use 'pending' to prevent double-submissions.
                While the server is processing, the button is disabled 
                and the text changes to "Creating...".
            */}
            <button disabled={pending} className="btn btn-primary">
                {pending ? "Creating..." : "Create Skill"}
            </button>
        </form>
    );
}