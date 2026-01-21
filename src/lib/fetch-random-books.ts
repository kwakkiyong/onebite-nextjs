import {BookData} from "@/types";

export default async function fetchRandomBooks(): Promise<BookData[]> {
    const url = `${process.env.NEXT_PUBLIC_API_SERVER_URL}`;

    try {
        const response = await fetch(url);
        if (!response.ok) {
            throw new Error("");
        }
        return await response.json();
    } catch (err) {
        console.error(err);
        return [];
    }
}