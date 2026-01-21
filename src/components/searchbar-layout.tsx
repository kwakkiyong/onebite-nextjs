import {ReactNode, useEffect, useState} from "react";
import {useRouter} from "next/router";
import style from "./searchbar-layout.module.css";

export default function SearchbarLayout({children}: { children: ReactNode }) {
    const router = useRouter();
    const [search, setSearch] = useState("");

    const onChangeSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
        setSearch(e.target.value);
    }

    const onSubmit = () => {
        if (!search || router.query.q === search) {
            return;
        }

        router.push(`/search?q=${search}`);
    };

    const onKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === "Enter") {
            onSubmit();
        }
    }

    useEffect(() => {
        setSearch((router.query.q as string) || "");
    }, [router.query.q]);

    return (
        <div>
            <div className={style.searchbar_container}>
                <input onKeyDown={onKeyDown} value={search} placeholder="검색어를 입력하세요..." onChange={onChangeSearch}/>
                <button onClick={onSubmit}>검색</button>
            </div>
            {children}
        </div>
    )
}