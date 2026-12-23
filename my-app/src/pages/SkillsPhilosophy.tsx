import { motion } from "framer-motion";
import FlowingMenu from "./FlowingMenu";

{/*skill links*/}
const skillCategories = [
    {
        link: "#",
        text: "Languages",
        items: [
            {
                name: "C++",
                url: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/cplusplus/cplusplus-original.svg",
            },
            {
                name: "Python",
                url: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg",
            },
            {
                name: "Javascript",
                url: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg",
            },
            {
                name: "SQL",
                url: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg",
            },
            {
                name: "HTML/CSS",
                url: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg",
            },
        ],
    },
    {
        link: "#",
        text: "Developer Tools",
        items: [
            {
                name: "VS Code",
                url: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vscode/vscode-original.svg",
            },
            {
                name: "Power BI",
                url: "https://img.icons8.com/?size=100&id=3sGOUDo9nJ4k&format=png&color=000000",
            },
            {
                name: "Colab",
                url: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/googlecolab/googlecolab-original.svg",
            },
            {
                name: "Cloudinary",
                url: "https://cdn.jsdelivr.net/gh/selfhst/icons/webp/cloudinary.webp",
            },
            {
                name: "GitHub",
                url: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg",
            },
            {
                name: "Git",
                url: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg",
            },
            {
                name: "Postman",
                url: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postman/postman-original.svg",
            },
        ],
    },
    {
        link: "#",
        text: "Technologies",
        items: [
            {
                name: "MongoDB",
                url: "https://cdn.jsdelivr.net/gh/selfhst/icons/webp/mongodb.webp",
            },
            {
                name: "React",
                url: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg",
            },
            {
                name: "Node",
                url: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg",
            },
            {
                name: "Express",
                url: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg",
            },
            {
                name: "Streamlit",
                url: "https://img.icons8.com/?size=100&id=Rffi8qeb2fK5&format=png&color=000000",
            },
            {
                name: "Numpy",
                url: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/numpy/numpy-original.svg",
            },
            {
                name: "Pandas",
                url: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/pandas/pandas-original.svg",
            },
            {
                name: "Vercel",
                url: "https://cdn.jsdelivr.net/gh/homarr-labs/dashboard-icons/webp/vercel-light.webp",
            },
            {
                name: "Render",
                url: "https://cdn.simpleicons.org/render/FFFFFF",
            },
        ],
    },
];

const SkillsPhilosophy = () => {
    return (
        <section className="w-full min-h-screen bg-white text-black font-sans flex flex-col justify-between overflow-hidden">
            <div className="w-full px-6 md:px-12 lg:px-16 pt-24 pb-6 md:pt-28 md:pb-8 lg:pt-28 bg-white z-10 shrink-0">
                <motion.div
                    initial={{ opacity: 1, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: "some" }}
                    transition={{ duration: 0.8 }}
                    className="grid grid-cols-1 md:grid-cols-5 gap-y-4 md:gap-x-8 items-start"
                >
                    {/*philosophy and author*/}
                    <div className="md:col-span-1">
                        <h2 className="text-xs font-bold uppercase tracking-widest">
                            Skills &amp; Philosophy
                        </h2>
                    </div>
                    <div className="md:col-span-4 min-w-0">
                        <blockquote className="text-[clamp(1.5rem,3.6vw,3.5rem)] font-black uppercase leading-[1.02] break-words">
                            &ldquo;SIMPLICITY IS ABOUT SUBTRACTING THE OBVIOUS
                            AND ADDING THE MEANINGFUL. GOOD DESIGN MAKES COMPLEX
                            SYSTEMS FEEL EFFORTLESS TO THE PEOPLE WHO USE
                            THEM.&rdquo;
                        </blockquote>
                        <p className="mt-5 text-sm">- John Maeda</p>
                    </div>
                </motion.div>
            </div>

            <div className="w-full border-t border-black relative overflow-hidden shrink-0">
                <FlowingMenu
                    items={skillCategories}
                    speed={3}
                    marqueeBgColor="#000000"
                />
            </div>
        </section>
    );
};

export default SkillsPhilosophy;