import style from "./[id].module.css";
import {GetStaticPropsContext, InferGetStaticPropsType} from "next";
import fetchOneBook from "@/lib/fetch-one-book";
import {useRouter} from "next/router";
import Head from "next/head";

export function getStaticPaths() {
    return {
        paths: [
            {params: {id: "1"}},
            {params: {id: "2"}},
            {params: {id: "3"}}
        ],
        fallback: false,
    }
}

export async function getStaticProps(context: GetStaticPropsContext) {
    const id = context.params!.id;
    const book = await fetchOneBook(Number(id));

    return {
        props: {
            book
        }
    };
}

export default function Page({book}: InferGetStaticPropsType<typeof getStaticProps>) {
    const router = useRouter();

    if (!book) {
        return (
            <div>
                오류가 발생했습니다. 다시 시도해주세요.
            </div>
        )
    }

    const {id, title, subTitle, description, author, publisher, coverImgUrl} = book;

    if (router.isFallback) {
        return (
            <div>
                <Head>
                    <title>한입북스</title>
                    <meta property="og:title" content="한입북스-검색결과"/>
                    <meta property="og:description" content="한입북스에 등록된 도서들을 만나보세요"/>
                    <meta property="og:image" content="/thumbnail.png"/>
                </Head>
                로딩 중입니다...
            </div>
        )
    }

    return (
        <div className={style.container}>
            <div
                className={style.cover_img_container}
                style={{backgroundImage: `url('${coverImgUrl}')`}}
            >
                <img src={coverImgUrl}/>
            </div>
            <div className={style.title}>{title}</div>
            <div className={style.subTitle}>{subTitle}</div>
            <div className={style.author}>
                {author} | {publisher}
            </div>
            <div className={style.description}>{description}</div>
        </div>
    );
}