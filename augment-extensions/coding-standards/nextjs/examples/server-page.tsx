type CatalogItem = {
  id: string;
  name: string;
  summary: string;
};

const items: CatalogItem[] = [
  { id: 'books', name: 'Books', summary: 'Printed and digital titles.' },
  { id: 'maps', name: 'Maps', summary: 'Local maps and route guides.' },
];

export default function Page() {
  return (
    <main>
      <h1>Catalog</h1>
      <ul>
        {items.map((item) => (
          <li key={item.id}>
            <h2>{item.name}</h2>
            <p>{item.summary}</p>
          </li>
        ))}
      </ul>
    </main>
  );
}
