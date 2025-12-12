// import axios from "axios";
// axios.defaults.baseURL = "http://localhost:8080"

// const fetcher = async (url) => {
//    try{
//    const {data} =  await axios.get(url);
//    return data;
//    }catch(err){
//     throw new Error(err);
//    }
// }

// export default fetcher;


// import axios from "axios";

// // Use environment variable for backend URL
// axios.defaults.baseURL = import.meta.env.VITE_API_URL;

// const fetcher = async (url) => {
//   try {
//     const { data } = await axios.get(url);
//     return data;
//   } catch (err) {
//     // Provide a better error message
//     console.error("API Fetch Error:", err);
//     throw err;
//   }
// };

// export default fetcher;



import axios from "axios";

// Priority 1: VITE_API_URL (Render backend)
// Fallback: localhost for development
axios.defaults.baseURL = import.meta.env.VITE_API_URL || "http://localhost:8080";

const fetcher = async (url) => {
  try {
    const { data } = await axios.get(url);
    return data;
  } catch (err) {
    console.error("API Fetch Error:", err);
    throw err; // keep the original error
  }
};

export default fetcher;
