import { notFound } from "next/navigation";
import ProductDetails from "../../../components/ProductDetails";
import { products } from "../../data/products";

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.id }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const product = products.find((item) => item.id === slug);
  return {
    title: product ? `${product.name} | Cultreboat` : "Piece | Cultreboat",
    description: product?.description,
  };
}

export default async function ProductPage({ params }) {
  const { slug } = await params;
  const product = products.find((item) => item.id === slug);
  if (!product) notFound();

  const sameCategory = products.filter((item) => item.id !== product.id && item.category === product.category);
  const otherPieces = products.filter((item) => item.id !== product.id && item.category !== product.category);
  const related = [...sameCategory, ...otherPieces].slice(0, 3);
  return <ProductDetails product={product} related={related} />;
}
