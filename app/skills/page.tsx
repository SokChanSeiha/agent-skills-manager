import Link from "next/link";
import { getSkills, SKILLS } from "./[ID]/SKILLS";

export default async function SkillsPage(){
    // const skillList = SKILLS;

    const skills = await getSkills();

    return <section className="p-4 flex flex-col gap-4 max-w-md mx-auto">
        <h1>All Skills</h1>
        <Link href="/skills/create" className="btn btn-primary mb-4 self-end">Create New Skill</Link>
        <ul>
            {skills.map((skill) => (
                <li key={skill.id}>
                    <Link href={`/skills/${skill.id}`}>- {skill.name}</Link>
                </li>
            ))}
        </ul>
        </section>
}
