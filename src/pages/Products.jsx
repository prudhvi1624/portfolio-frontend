import { Link } from "react-router-dom";

const templates = [
  { name: "Classic", id: "classic" },
  { name: "Dark", id: "dark" },
  { name: "Minimal", id: "minimal" },
  { name: "Gradient", id: "gradient" }
];

function Products() {
  return (
    <div className="p-10 text-center">

      <h1 className="text-3xl">Choose Your Template</h1>

      <div className="grid grid-cols-2 gap-6 mt-10">

        {templates.map(t => (
          <div key={t.id} className="bg-gray-800 p-6 rounded">

            <h2>{t.name}</h2>

            <Link to="/dashboard">
              <button className="mt-4 bg-green-500 px-4 py-2 rounded">
                Use Template
              </button>
            </Link>

          </div>
        ))}

      </div>

    </div>
  );
}

export default Products;