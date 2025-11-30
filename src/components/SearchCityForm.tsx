import { type FC, type ChangeEvent } from "react";

interface Props {
  query: string;
  onChange: (value: string) => void;
}

const SearchCityForm: FC<Props> = ({ query, onChange }) => {
  const handleInput = (e: ChangeEvent<HTMLInputElement>) => {
    onChange(e.target.value);
  };

  return (
    <div style={{ marginBottom: "20px" }}>
      <input
        type="text"
        placeholder="Search for a city"
        value={query}
        onChange={handleInput}
        style={{
          padding: "15px 20px",
          width: "400px",
          borderRadius: "20px",
          fontSize: "18px",
          border: "1px solid #ccc",
          boxShadow: "0 4px 6px rgba(0,0,0,0.1)",
          outline: "none",
        }}
      />
    </div>
  );
};

export default SearchCityForm;
