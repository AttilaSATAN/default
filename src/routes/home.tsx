import type { Route } from "./+types/home";


export function meta({ }: Route.MetaArgs) {
    return [
        { title: "Garson" },
        { name: "description", content: "Gayrimenkulden daha fazla kazan!" },
    ];
}

export default function Home() {
    return (
        <main className="flex flex-col gap-16 max-w-1 ">
            <h1>HELLO</h1>
        </main>
    )

}
