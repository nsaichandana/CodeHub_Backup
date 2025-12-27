export type ProjectStatus = 'ongoing' | 'completed' | 'upcoming';

export interface Project {
    title: string;
    description: string;
    status: ProjectStatus;
    image: string;
    tags: string[];
    links?: {
        demo?: string;
        github?: string;
    };
}

export const projects: Project[] = [
    {
        title: "AI Study Assistant",
        description: "An AI-powered study companion that helps students organize notes and prepare for exams using natural language processing.",
        status: "ongoing",
        image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=600&h=400&fit=crop",
        tags: ["React", "Python", "OpenAI API"],
        links: {
            github: "#",
            demo: "#"
        }
    },
    {
        title: "Campus Navigation App",
        description: "AR-powered navigation system for finding your way around campus, including indoor navigation for complex buildings.",
        status: "completed",
        image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=400&fit=crop",
        tags: ["React Native", "AR.js", "Firebase"],
        links: {
            github: "#",
            demo: "#"
        }
    },
    {
        title: "E-Library Portal",
        description: "Digital library management system with smart recommendations based on reading history and course requirements.",
        status: "ongoing",
        image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&h=400&fit=crop",
        tags: ["Next.js", "Supabase", "Tailwind"],
        links: {
            github: "#"
        }
    },
    {
        title: "Event Management System",
        description: "Complete solution for organizing and managing club events, from registration to feedback collection.",
        status: "completed",
        image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=600&h=400&fit=crop",
        tags: ["React", "Node.js", "MongoDB"],
        links: {
            github: "#",
            demo: "#"
        }
    },
];
