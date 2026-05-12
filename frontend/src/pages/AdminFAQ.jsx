// import React, { useEffect, useState } from "react";
// import axios from "axios";

// const AdminFAQ = () => {

//   const [question, setQuestion] = useState("");
//   const [answer, setAnswer] = useState("");

//   const [faqs, setFaqs] = useState([]);

//   const [editId, setEditId] = useState(null);



//   const fetchFAQs = async () => {
//     try {

//       const res = await axios.get(
//         "http://localhost:5000/api/faqs/all"
//       );

//       setFaqs(res.data);

//     } catch (error) {
//       console.log(error);
//     }
//   };



//   useEffect(() => {
//     fetchFAQs();
//   }, []);




//   const handleSubmit = async () => {

//     try {

//       if (editId) {

//         await axios.put(
//           `http://localhost:5000/api/faqs/update/${editId}`,
//           {
//             question,
//             answer,
//           }
//         );

//         setEditId(null);

//       } else {

//         await axios.post(
//           "http://localhost:5000/api/faqs/add",
//           {
//             question,
//             answer,
//           }
//         );
//       }

//       setQuestion("");
//       setAnswer("");

//       fetchFAQs();

//     } catch (error) {
//       console.log(error);
//     }
//   };




//   const handleDelete = async (id) => {

//     try {

//       await axios.delete(
//         `http://localhost:5000/api/faqs/delete/${id}`
//       );

//       fetchFAQs();

//     } catch (error) {
//       console.log(error);
//     }
//   };




//   const handleEdit = (faq) => {

//     setQuestion(faq.question);

//     setAnswer(faq.answer);

//     setEditId(faq.id);
//   };




//   return (
//     <div style={{
//       padding: "30px",
//       color: "white",
//       background: "#020817",
//       minHeight: "100vh"
//     }}>

//       <h1>FAQs</h1>

//       <div style={{
//         background: "#000",
//         padding: "30px",
//         borderRadius: "20px",
//         marginTop: "20px"
//       }}>

//         <h2>Submit a New FAQ</h2>

//         <input
//           type="text"
//           placeholder="Question"
//           value={question}
//           onChange={(e) => setQuestion(e.target.value)}
//           style={{
//             width: "100%",
//             padding: "15px",
//             marginTop: "20px",
//             background: "#0a0a0a",
//             color: "white",
//             border: "1px solid #333",
//             borderRadius: "10px"
//           }}
//         />



//         <textarea
//           placeholder="Answer"
//           value={answer}
//           onChange={(e) => setAnswer(e.target.value)}
//           rows={6}
//           style={{
//             width: "100%",
//             padding: "15px",
//             marginTop: "20px",
//             background: "#0a0a0a",
//             color: "white",
//             border: "1px solid #333",
//             borderRadius: "10px"
//           }}
//         />



//         <button
//           onClick={handleSubmit}
//           style={{
//             width: "100%",
//             padding: "15px",
//             marginTop: "20px",
//             borderRadius: "12px",
//             border: "none",
//             fontWeight: "bold",
//             cursor: "pointer"
//           }}
//         >
//           {editId ? "Update FAQ" : "Add FAQ"}
//         </button>
//       </div>





//       <div style={{ marginTop: "50px" }}>

//         <h1>Pending Approval</h1>

//         {
//           faqs.map((faq) => (

//             <div
//               key={faq.id}
//               style={{
//                 background: "#000",
//                 padding: "25px",
//                 marginTop: "20px",
//                 borderRadius: "20px",
//                 border: "1px solid #222"
//               }}
//             >

//               <div style={{
//                 display: "flex",
//                 justifyContent: "space-between"
//               }}>

//                 <h2>{faq.question}</h2>

//                 <span style={{
//                   background: "#f5e7a1",
//                   color: "#000",
//                   padding: "8px 15px",
//                   borderRadius: "20px",
//                   fontWeight: "bold"
//                 }}>
//                   {faq.status}
//                 </span>

//               </div>

//               <p style={{ marginTop: "20px" }}>
//                 {faq.answer}
//               </p>

//               <hr style={{
//                 marginTop: "20px",
//                 borderColor: "#222"
//               }} />

//               <p style={{
//                 marginTop: "20px",
//                 color: "#aaa"
//               }}>
//                 Waiting for admin approval
//               </p>

//               <div style={{
//                 display: "flex",
//                 gap: "20px",
//                 marginTop: "20px"
//               }}>

//                 <button
//                   onClick={() => handleEdit(faq)}
//                 >
//                   Edit
//                 </button>

//                 <button
//                   onClick={() => handleDelete(faq.id)}
//                 >
//                   Delete
//                 </button>

//               </div>
//             </div>
//           ))
//         }

//       </div>
//     </div>
//   );
// };

// export default AdminFAQ;




// import React, { useEffect, useState } from "react";
// import axios from "axios";

// const AdminFAQ = () => {

//   const [question, setQuestion] = useState("");
//   const [answer, setAnswer] = useState("");
//   const [faqs, setFaqs] = useState([]);
//   const [editId, setEditId] = useState(null);



//   // FETCH FAQS
//   const fetchFAQs = async () => {

//     try {

//       const res = await axios.get(
//         "http://localhost:5000/api/faqs/all"
//       );

//       setFaqs(res.data);

//     } catch (error) {
//       console.log(error);
//     }
//   };



//   useEffect(() => {
//     fetchFAQs();
//   }, []);




//   // ADD / UPDATE FAQ
//   const handleSubmit = async () => {

//     try {

//       if (!question || !answer) {
//         alert("Please fill all fields");
//         return;
//       }

//       if (editId) {

//         await axios.put(
//           `http://localhost:5000/api/faqs/update/${editId}`,
//           {
//             question,
//             answer,
//           }
//         );

//         setEditId(null);

//       } else {

//         await axios.post(
//           "http://localhost:5000/api/faqs/add",
//           {
//             question,
//             answer,
//           }
//         );
//       }

//       setQuestion("");
//       setAnswer("");

//       fetchFAQs();

//     } catch (error) {
//       console.log(error);
//     }
//   };




//   // DELETE FAQ
//   const handleDelete = async (id) => {

//     try {

//       await axios.delete(
//         `http://localhost:5000/api/faqs/delete/${id}`
//       );

//       fetchFAQs();

//     } catch (error) {
//       console.log(error);
//     }
//   };




//   // EDIT FAQ
//   const handleEdit = (faq) => {

//     setQuestion(faq.question);
//     setAnswer(faq.answer);
//     setEditId(faq.id);
//   };





//   return (

//     <div
//       style={{
//         background: "#020B1C",
//         minHeight: "100vh",
//         padding: "40px",
//         color: "white",
//       }}
//     >

//       {/* MAIN CONTAINER */}
//       <div
//         style={{
//           maxWidth: "1200px",
//           margin: "0 auto",
//         }}
//       >

//         {/* PAGE TITLE */}
//         <div
//           style={{
//             textAlign: "center",
//             marginBottom: "40px",
//           }}
//         >

//           <h1
//             style={{
//               fontSize: "70px",
//               fontWeight: "300",
//               marginBottom: "10px",
//             }}
//           >
//             FAQs
//           </h1>

//           <p
//             style={{
//               color: "#A1A1AA",
//               fontSize: "18px",
//             }}
//           >
//             Find answers quickly or contribute your own questions.
//           </p>

//         </div>





//         {/* TOP CARD */}
//         <div
//           style={{
//             background: "#050505",
//             borderRadius: "28px",
//             border: "1px solid #1F2937",
//             overflow: "hidden",
//           }}
//         >

//           {/* TOP HEADER */}
//           {/* <div
//             style={{
//               padding: "22px",
//               borderBottom: "1px solid #1F2937",
//               textAlign: "center",
//               fontWeight: "600",
//               fontSize: "22px",
//             }}
//           >
//             Add New FAQ
//           </div> */}





//           {/* FORM SECTION */}
//           <div
//             style={{
//               padding: "35px",
//             }}
//           >

//             <h2
//               style={{
//                 fontSize: "24px",
//                 marginBottom: "10px",
//               }}
//             >
//               Add a New FAQ
//             </h2>

//             <p
//               style={{
//                 color: "#A1A1AA",
//                 marginBottom: "30px",
//               }}
//             >
//               Add your question below. It will appear in the pending section until approved.
//             </p>





//             {/* INNER FORM BOX */}
//             <div
//               style={{
//                 border: "1px solid #1F2937",
//                 borderRadius: "24px",
//                 padding: "35px",
//               }}
//             >

//               {/* QUESTION */}
//               <input
//                 type="text"
//                 placeholder="Question"
//                 value={question}
//                 onChange={(e) => setQuestion(e.target.value)}
//                 style={{
//                   width: "100%",
//                   padding: "18px",
//                   background: "#050505",
//                   border: "1px solid #1F2937",
//                   borderRadius: "16px",
//                   color: "white",
//                   fontSize: "18px",
//                   marginBottom: "25px",
//                   outline: "none",
//                 }}
//               />





//               {/* ANSWER */}
//               <textarea
//                 placeholder="Answer"
//                 value={answer}
//                 onChange={(e) => setAnswer(e.target.value)}
//                 rows={5}
//                 style={{
//                   width: "100%",
//                   padding: "18px",
//                   background: "#050505",
//                   border: "1px solid #1F2937",
//                   borderRadius: "16px",
//                   color: "white",
//                   fontSize: "18px",
//                   resize: "none",
//                   marginBottom: "25px",
//                   outline: "none",
//                 }}
//               />





//               {/* BUTTON */}
//               <button
//                 onClick={handleSubmit}
//                 style={{
//                   width: "100%",
//                   padding: "18px",
//                   background: "#E5E5E5",
//                   border: "none",
//                   borderRadius: "16px",
//                   fontSize: "18px",
//                   fontWeight: "600",
//                   cursor: "pointer",
//                 }}
//               >
//                 {editId ? "Update FAQ" : "Add FAQ"}
//               </button>

//             </div>
//           </div>
//         </div>








//         {/* PENDING SECTION */}
//         <div
//           style={{
//             marginTop: "50px",
//           }}
//         >

//           <h1
//             style={{
//               fontSize: "26px",
//               marginBottom: "8px",
//             }}
//           >
//             Pending Approval
//           </h1>

//           <p
//             style={{
//               color: "#A1A1AA",
//               marginBottom: "25px",
//             }}
//           >
//             These FAQs are waiting for approval.
//           </p>





//           {/* FAQ CARDS */}
//           {
//             faqs.map((faq) => (

//               <div
//                 key={faq.id}
//                 style={{
//                   background: "#050505",
//                   border: "1px solid #1F2937",
//                   borderRadius: "24px",
//                   padding: "30px",
//                   marginBottom: "25px",
//                 }}
//               >

//                 {/* TOP */}
//                 <div
//                   style={{
//                     display: "flex",
//                     justifyContent: "space-between",
//                     alignItems: "center",
//                   }}
//                 >

//                   <h2
//                     style={{
//                       fontSize: "20px",
//                       marginBottom: "20px",
//                     }}
//                   >
//                     {faq.question}
//                   </h2>





//                   {/* STATUS */}
//                   <div
//                     style={{
//                       background: "#F3E7A6",
//                       color: "#6B5B00",
//                       padding: "8px 16px",
//                       borderRadius: "20px",
//                       fontWeight: "600",
//                       fontSize: "14px",
//                     }}
//                   >
//                     PENDING
//                   </div>

//                 </div>





//                 {/* ANSWER */}
//                 <p
//                   style={{
//                     color: "#E5E7EB",
//                     marginBottom: "25px",
//                     lineHeight: "1.7",
//                   }}
//                 >
//                   {faq.answer}
//                 </p>





//                 <hr
//                   style={{
//                     borderColor: "#1F2937",
//                     marginBottom: "20px",
//                   }}
//                 />





//                 {/* APPROVAL TEXT */}
//                 <p
//                   style={{
//                     color: "#9CA3AF",
//                     marginBottom: "20px",
//                   }}
//                 >
//                   Waiting for admin approval
//                 </p>





//                 {/* BUTTONS */}
//                 <div
//                   style={{
//                     display: "flex",
//                     gap: "12px",
//                   }}
//                 >

//                   <button
//                     onClick={() => handleEdit(faq)}
//                     style={{
//                       padding: "8px 18px",
//                       background: "transparent",
//                       border: "1px solid #4B5563",
//                       color: "white",
//                       borderRadius: "10px",
//                       cursor: "pointer",
//                       fontSize: "14px",
//                     }}
//                   >
//                     Edit
//                   </button>





//                   <button
//                     onClick={() => handleDelete(faq.id)}
//                     style={{
//                       padding: "8px 18px",
//                       background: "transparent",
//                       border: "1px solid red",
//                       color: "red",
//                       borderRadius: "10px",
//                       cursor: "pointer",
//                       fontSize: "14px",
//                     }}
//                   >
//                     Delete
//                   </button>

//                 </div>

//               </div>
//             ))
//           }

//         </div>
//       </div>
//     </div>
//   );
// };

// export default AdminFAQ;




import React, { useEffect, useState } from "react";
import axios from "axios";

const AdminFAQ = () => {

  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [faqs, setFaqs] = useState([]);
  const [editId, setEditId] = useState(null);



  // FETCH FAQS
  const fetchFAQs = async () => {

    try {

      const res = await axios.get(
        "http://localhost:5000/api/faqs/all"
      );

      setFaqs(res.data);

    } catch (error) {
      console.log(error);
    }
  };



  useEffect(() => {
    fetchFAQs();
  }, []);





  // ADD / UPDATE FAQ
  const handleSubmit = async () => {

    try {

      if (!question || !answer) {
        alert("Please fill all fields");
        return;
      }

      if (editId) {

        await axios.put(
          `http://localhost:5000/api/faqs/update/${editId}`,
          {
            question,
            answer,
          }
        );

        setEditId(null);

      } else {

        await axios.post(
          "http://localhost:5000/api/faqs/add",
          {
            question,
            answer,
          }
        );
      }

      setQuestion("");
      setAnswer("");

      fetchFAQs();

    } catch (error) {
      console.log(error);
    }
  };





  // DELETE FAQ
  const handleDelete = async (id) => {

    try {

      await axios.delete(
        `http://localhost:5000/api/faqs/delete/${id}`
      );

      fetchFAQs();

    } catch (error) {
      console.log(error);
    }
  };





  // EDIT FAQ
  const handleEdit = (faq) => {

    setQuestion(faq.question);
    setAnswer(faq.answer);
    setEditId(faq.id);
  };







  return (

    <div
      style={{
        background: "#020B1C",
        minHeight: "100vh",
        padding: "40px",
        color: "white",
      }}
    >

      {/* MAIN CONTAINER */}
      <div
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
        }}
      >

        {/* PAGE TITLE */}
        <div
          style={{
            textAlign: "center",
            marginBottom: "40px",
          }}
        >

          <h1
            style={{
              fontSize: "70px",
              fontWeight: "300",
              marginBottom: "10px",
            }}
          >
            FAQs
          </h1>

          <p
            style={{
              color: "#A1A1AA",
              fontSize: "18px",
            }}
          >
            Find answers quickly or contribute your own questions.
          </p>

        </div>







        {/* MAIN BOX */}
        <div
          style={{
            background: "#050505",
            borderRadius: "28px",
            border: "1px solid #1F2937",
            overflow: "hidden",
          }}
        >

          {/* FORM SECTION */}
          <div
            style={{
              padding: "35px",
            }}
          >

            <h2
              style={{
                fontSize: "24px",
                marginBottom: "10px",
              }}
            >
              Add a New FAQ
            </h2>

            <p
              style={{
                color: "#A1A1AA",
                marginBottom: "30px",
              }}
            >
              Add your question below. It will appear in the pending section until approved.
            </p>







            {/* INNER FORM BOX */}
            <div
              style={{
                border: "1px solid #1F2937",
                borderRadius: "24px",
                padding: "35px",
              }}
            >

              {/* QUESTION */}
              <input
                type="text"
                placeholder="Question"
                value={question}
                onChange={(e) => setQuestion(e.target.value)}
                style={{
                  width: "100%",
                  padding: "18px",
                  background: "#050505",
                  border: "1px solid #1F2937",
                  borderRadius: "16px",
                  color: "white",
                  fontSize: "18px",
                  marginBottom: "25px",
                  outline: "none",
                  boxSizing: "border-box",
                }}
              />







              {/* ANSWER */}
              <textarea
                placeholder="Answer"
                value={answer}
                onChange={(e) => setAnswer(e.target.value)}
                rows={5}
                style={{
                  width: "100%",
                  padding: "18px",
                  background: "#050505",
                  border: "1px solid #1F2937",
                  borderRadius: "16px",
                  color: "white",
                  fontSize: "18px",
                  resize: "none",
                  marginBottom: "25px",
                  outline: "none",
                  boxSizing: "border-box",
                }}
              />







              {/* BUTTON */}
              <button
                onClick={handleSubmit}
                style={{
                  width: "100%",
                  padding: "18px",
                  background: "#E5E5E5",
                  border: "none",
                  borderRadius: "16px",
                  fontSize: "18px",
                  fontWeight: "600",
                  cursor: "pointer",
                }}
              >
                {editId ? "Update FAQ" : "Add FAQ"}
              </button>

            </div>
          </div>









          {/* PENDING SECTION INSIDE SAME BOX */}
          <div
            style={{
              padding: "35px",
              paddingTop: "10px",
              
            }}
          >
          


            {/* TOP ROW */}
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: "25px",
                //  paddingLeft: "35px",
                
              }}
            >

              <div>
            {/* <div style={{ paddingLeft: "0", margin: "0", padding: "0" }}> */}

                <div
                    style={{
                    fontSize: "26px",
                    fontWeight: "600",
                    color: "white",
                    margin: "0 0 5px 0",
                     marginLeft: "-37px",
                    // padding: "0",
                    }}
                >
                    Pending Approval
                </div>

                <p
                  style={{
                    color: "#A1A1AA",
                    margin: "0",
                    padding: "0",
                  }}
                >
                  These FAQs are waiting for approval.
                </p>

              </div>
              {/* </div> */}







              {/* COUNT */}
              <div
                style={{
                  width: "46px",
                  height: "46px",
                  borderRadius: "50%",
                  background: "#1F1F1F",
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                  fontWeight: "600",
                }}
              >
                {faqs.length}
              </div>

            </div>









            {/* FAQ CARDS */}
            {
              faqs.map((faq) => (

                <div
                  key={faq.id}
                  style={{
                    background: "#050505",
                    border: "1px solid #1F2937",
                    borderRadius: "24px",
                    padding: "30px",
                    marginTop: "30px",
                  }}
                >

                  {/* TOP */}
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "flex-start",
                    }}
                  >

                    <h2
                      style={{
                        fontSize: "20px",
                        marginBottom: "25px",
                      }}
                    >
                      {faq.question}
                    </h2>







                    {/* STATUS */}
                    <div
                      style={{
                        background: "#F3E7A6",
                        color: "#6B5B00",
                        padding: "8px 16px",
                        borderRadius: "20px",
                        fontWeight: "600",
                        fontSize: "14px",
                      }}
                    >
                      PENDING
                    </div>

                  </div>







                  {/* ANSWER */}
                  <p
                    style={{
                      color: "#E5E7EB",
                      lineHeight: "1.7",
                      marginBottom: "25px",
                      textAlign: "left",
                    }}
                  >
                    {faq.answer}
                  </p>







                  <hr
                    style={{
                      borderColor: "#1F2937",
                      marginBottom: "20px",
                    }}
                  />







                  {/* APPROVAL TEXT */}
                  <p
                    style={{
                      color: "#9CA3AF",
                      marginBottom: "20px",
                      textAlign: "left",
                    }}
                  >
                    Waiting for admin approval
                  </p>







                  {/* BUTTONS */}
                  <div
                    style={{
                      display: "flex",
                      gap: "12px",
                    }}
                  >

                    <button
                      onClick={() => handleEdit(faq)}
                      style={{
                        padding: "8px 18px",
                        background: "transparent",
                        border: "1px solid #4B5563",
                        color: "white",
                        borderRadius: "10px",
                        cursor: "pointer",
                        fontSize: "14px",
                      }}
                    >
                      Edit
                    </button>







                    <button
                      onClick={() => handleDelete(faq.id)}
                      style={{
                        padding: "8px 18px",
                        background: "transparent",
                        border: "1px solid red",
                        color: "red",
                        borderRadius: "10px",
                        cursor: "pointer",
                        fontSize: "14px",
                      }}
                    >
                      Delete
                    </button>

                  </div>

                </div>
              ))
            }

          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminFAQ;