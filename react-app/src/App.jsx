/*PACKAGES*/
// import { BrowserRouter } from "react-router-dom";
// import { Provider } from "react-redux";
// import { ToastContainer } from "react-toastify";
/*CSS*/
import "./App.css";

/*SERVICES*/
// import { WebRoutes } from "./routes";
// import { store } from "./redux/store";

function App() {
    return (
        // <Provider store={store}>
        //     <BrowserRouter>
                <div className="block slg:hidden  items-center justify-center h-screen bg-gray-100">
                    <p className="text-center text-lg font-semibold text-red-500">
                        Kindly use the landscape mode for better experience.
                    </p>
                </div>
        //         <div className="hidden slg:block">
        //             <WebRoutes />
        //         </div>
        //         <ToastContainer />
        //     </BrowserRouter>
        // </Provider>
    );
}

export default App;
