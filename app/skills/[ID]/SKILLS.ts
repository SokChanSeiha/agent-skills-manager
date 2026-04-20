// schema
export type skill = {
    id: string;
    name: string;
    description: string;
    category: string;
    createdAt: string;
    updatedAt: string;
}

// The SKILLS Array (The Data)
export let SKILLS: skill[] = [
    {
        id: "1",
        name: "JavaScript",
        description: "A versatile programming language used for web development.",
        category: "Programming Language",
        createdAt: "2023-01-01",
        updatedAt: "2023-01-01"
    },{
        id: "2",
        name: "Python",
        description: "A high-level programming language known for its simplicity and readability.",
        category: "Programming Language",
        createdAt: "2023-01-01",
        updatedAt: "2023-01-01"
    }
    ,{
        id: "3",
        name: "Java",
        description: "A class-based, object-oriented programming language.",
        category: "Programming Language",
        createdAt: "2023-01-01",
        updatedAt: "2023-01-01"
    }
]

export async function getSkills() {
    await new Promise((resolve) => setTimeout(resolve, 2000)); // Simulate async delay
    return [...SKILLS];
}

export async function addSkill(skill: skill) {
    await new Promise((resolve) => setTimeout(resolve, 3000)); // wait this simulates a delay for async operations like database writes
    SKILLS = [...SKILLS, skill];
    console.log('Skills updated:', SKILLS);
    return getSkills();
}