interface SearchProps {
    getinput: (value: string) => void;
}

function Search({ getinput }: SearchProps) {
    return (
        <form
            className="vasanth"
            onSubmit={(event) => {
                event.preventDefault();
                const input = event.currentTarget.elements.namedItem("search");
                if (input instanceof HTMLInputElement) {
                    getinput(input.value);
                }
            }}
        >
            <input type="text" name="search" />
            <button type="submit">Search</button>
        </form>
    );
}

export default Search;
