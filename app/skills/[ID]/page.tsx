import { getSkills, skill, SKILLS } from "./SKILLS";
import NotFound from "./not-found";

export default async function SkillPage({ params }: { params: { ID: string } }) {

    const skills = await getSkills(); // related to unfound, we get an ID
    const { ID } = await params;
    const skill = skills.find((skill) => skill.id === ID);

    if (!skill){
        return NotFound(); // this is a Next.js function that triggers the not-found.tsx component
    }

    return (<article className="max-w-xl mx-auto flex flex-col p-4 gap-4  ">
        <h1>Name: {skill?.name}</h1>
        <p>Description: {skill?.description}</p>
        <p>Category: {skill?.category}</p>
        <p>Created: {skill?.createdAt}</p>
        <p>Updated: {skill?.updatedAt}</p>
    </article>
    );
}