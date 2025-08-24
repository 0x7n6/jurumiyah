import { glob } from "astro/loaders";
import { defineCollection, z } from "astro:content";

// Page
const homepageCollection = defineCollection({
    loader: glob({ pattern: "**/*.{md,mdx}", base: "src/content/home" }),
    schema: z.object({
        title: z.string(),
        description: z.string(),
        meta_title: z.string(),
        hero: z.object({
            title: z.string(),
            image: z.string(),
            subtitle: z.string(),
            form: z.object({
                placeholder: z.string(),
                label: z.string(),
                subtitle: z.string(),
            }),
            clients: z.object({
                title: z.string(),
                logos: z.array(z.string()),
            }),
        }),
        whatwedo: z.object({
            title: z.string(),
            image: z.string(),
            features: z.array(z.string()),
        }),
        collaborate: z.object({
            header: z.string(),
            title: z.string(),
            image: z.string(),
            content: z.string(),
            button: z.object({
                enable: z.boolean(),
                label: z.string(),
                link: z.string(),
            }),
        }),
        fromjurumiyah: z.object({
            title: z.string(),
            subtitle: z.string(),
        }),
        matn: z.object({
            title: z.string(),
            subtitle: z.string(),
            image: z.string(),
            button: z.object({
                label: z.string(),
                link: z.string(),
            }),
        }),
        qawaid: z.object({
            title: z.string(),
            subtitle: z.string(),
            image: z.string(),
            button: z.object({
                label: z.string(),
                link: z.string(),
            }),
        }),
        connection: z.object({
            title: z.string(),
            subtitle: z.string(),
            image: z.string(),
            button: z.object({
                label: z.string(),
                link: z.string(),
            }),
        }),
    }),
});

const aboutCollection = defineCollection({
    loader: glob({ pattern: "**/*.{md,mdx}", base: "src/content/about" }),
    schema: z.object({
        title: z.string(),
        meta_title: z.string().optional(),
        description: z.string().optional(),
        body: z.object({
            title: z.string(),
            motto: z.string(),
            teams: z.array(
                z.object({
                    name: z.string(),
                    image: z.string(),
                    quotes: z.string(),
                    social_media: z.object({
                        github: z.string(),
                        linkedin: z.string(),
                        instagram: z.string(),
                        blog: z.string(),
                    }),
                }),
            ),
        }),
    }),
});

const contactCollection = defineCollection({
    loader: glob({ pattern: "**/*.{md,mdx}", base: "src/content/contact" }),
    schema: z.object({
        title: z.string(),
        meta_title: z.string().optional(),
        description: z.string().optional(),
    }),
});

const qawaidCollection = defineCollection({
    loader: glob({ pattern: "**/*.{md,mdx}", base: "src/content/qawaid" }),
    schema: z.object({
        title: z.string(),
        meta_title: z.string().optional(),
        description: z.string(),
        slug: z.string().optional(),
        hero: z
            .object({
                title: z.string(),
                description: z.string(),
            })
            .optional(),
    }),
});

const matnCollection = defineCollection({
    loader: glob({ pattern: "**/*.{md,mdx}", base: "src/content/matn" }),
    schema: z.object({
        title: z.string(),
        meta_title: z.string().optional(),
        description: z.string().optional(),
        image: z.string().optional(),
        draft: z.boolean().optional(),
        hero: z
            .object({
                title: z.string(),
                update: z.string().optional(),
                content: z.string().optional(),
            })
            .optional(),
    }),
});

// Export collections
export const collections = {
    homepage: homepageCollection,
    qawaid: qawaidCollection,
    matns: matnCollection,
    about: aboutCollection,
    contact: contactCollection,
};
