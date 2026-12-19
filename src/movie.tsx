import Search from "./search";
import { useEffect, useState } from "react";

interface ShowResult {
    show: {
        id: number;
        name: string;
        premiered: string | null;
        image: {
            medium: string;
        } | null;
    };
}

function Api() {
    const [input, setInput] = useState("");
    const [data, setData] = useState<ShowResult[]>([]);

    function getInput(value: string) {
        setInput(value);
        if (!value.trim()) setData([]);
    }

    useEffect(() => {
        if (!input.trim()) return;

        fetch(`https://api.tvmaze.com/search/shows?q=${encodeURIComponent(input)}`)
            .then((response) => response.json())
            .then((results: ShowResult[]) => setData(results))
            .catch((error: unknown) => console.error(error));
    }, [input]);

    return (
        <>
            <Search getinput={getInput} />
            {data.map((item) => (
                <div key={item.show.id}>
                    {item.show.image && (
                        <img src={item.show.image.medium} alt={item.show.name} />
                    )}
                    <h3>{item.show.name}</h3>
                    <p>{item.show.premiered?.slice(0, 4) || "N/A"}</p>
                    <button onClick={() => alert(`Booked: ${item.show.name}`)}>
                        Book Now
                    </button>
                </div>
            ))}
        </>
    );
}

export default Api;
