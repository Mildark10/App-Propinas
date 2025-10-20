import MenuItem from "./components/MenuItem";
import OrderContents from "./components/OrderContents";
import OrderTotals from "./components/OrderTotals";
import TipPercentageForm from "./components/TipPercentageForm";
import { menuItems } from "./data/db";
import useOrder from "./hooks/useOrder";

function App() {
  const { order, tip, setTip, addIten, removeItem, placeOrder } = useOrder();

  return (
    <>
      {/* HEADER */}
      <header className="bg-indigo-700 text-white py-6 shadow-md">
        <h1 className="text-center text-3xl md:text-4xl font-extrabold tracking-wide">
          Contador de Propinas y Consumo
        </h1>
      </header>

      {/* MAIN CONTENT */}
      <main className="max-w-7xl mx-auto px-4 md:px-10 py-10 grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* MENU SECTION */}
        <section>
          <h2 className="text-2xl md:text-3xl font-bold mb-6 text-indigo-700">
            Menú
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {menuItems.map((item) => (
              <MenuItem key={item.id} item={item} addIten={addIten} />
            ))}
          </div>
        </section>

        {/* ORDER SECTION */}
        <section className="bg-white border-2 border-dashed border-indigo-300 rounded-2xl shadow-md p-6 flex flex-col gap-6">

          {
            order.length > 0 ? (

              <>
                <OrderContents order={order} removeItem={removeItem} />

                <div className="border-t border-gray-200"></div>

                <TipPercentageForm
                  setTip={setTip}
                  tip={tip}
                />

                <div className="border-t border-gray-200"></div>

                <OrderTotals
                  order={order}
                  tip={tip}
                  placeOrder={placeOrder}
                />
              </>
            ) : (
              <p className="text-center">
                La Orden esta Vacia
              </p>
            )
          }


        </section>
      </main>

      {/* FOOTER */}
      <footer className="text-center py-6 text-sm text-gray-500">
        💡 Desarrollado con <span className="text-indigo-500 font-semibold">React + Tailwind</span>
      </footer>
    </>
  );
}

export default App;
