import './globals.css';
import { ProductProvider } from '../context/ProductContext';

export default function RootLayout({ children }) {
  return (
    <html>
      <body>
        <ProductProvider>
          {children}
        </ProductProvider>
      </body>
    </html>
  );
}
