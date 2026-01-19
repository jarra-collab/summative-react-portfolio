export default function SearchBar({ setSearch }) {
  return (
    <input
      className="search"
      type="text"
      placeholder="Search projects..."
      onChange={(e) => setSearch(e.target.value)}
    />
  );
}