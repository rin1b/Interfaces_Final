import Products from '../components/Products';
import '../styles/Pages.css';

export default function ProductsPage() {
  return (
    <div className="page">
      <div className="page-header">
        <h1>Nuestro Menú Premium</h1>
        <p>Descubre todas nuestras deliciosas hamburguesas gourmet</p>
      </div>
      <Products />
    </div>
  );
}
