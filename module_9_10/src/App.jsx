import AnotherFetch from "./AnotherFetch"
import CardPage from "./CardPage"
import FetchApi from "./FetchApi"
import Footer from "./Footer"
import Header from "./Header"

function App() {

  return (
    <>
      <div className=" min-h-screen bg-gray-100 flex flex-col">
        <Header />
        <main className="flex-1 py-8">
          <div className=" max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* <CardPage /> */}
          {/* <FetchApi /> */}
          <AnotherFetch />
          </div>
        </main>
        <Footer />
      </div>
    </>
  )
}

export default App
