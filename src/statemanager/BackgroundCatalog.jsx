// import { collection, getDocs, onSnapshot, query } from "firebase/firestore";
// import React, { useEffect } from "react";
// import { db } from "../Firebase/Firebase";
// import { useDispatch, useSelector } from "react-redux";
// import { setAllUsers } from "./slices/DatabaseSlice";
// import { selectLoginUserDetails } from "./slices/LoginUserSlice";
// import { setAllPolicies } from "./slices/UserPoliciesSlice";

// const BackgroundCatalog = ({ children }) => {
//   const dispatch = useDispatch();
//   const LoginDetails = useSelector(selectLoginUserDetails);

//   useEffect(() => {
//     const AllUsersCollectionRef = collection(db, `users_db`);

//     const q = query(AllUsersCollectionRef);
//     const alldata = onSnapshot(q, (querySnapshot) => {
//       const items = [];
//       querySnapshot.forEach((doc) => {
//         items.push(doc.data());
//       });

//       dispatch(setAllUsers(items));
//     });
//     return () => {
//       alldata();
//     };
//   }, []);

//   useEffect(() => {
//     const fetchData = async () => {
//       try {
//         const policies = [];

//         const querySnapshot = await getDocs(
//           collection(db, `users_db/${LoginDetails?.AccountId}/Policy`)
//         );
//         querySnapshot.forEach((doc) => {
//           // doc.data() is never undefined for query doc snapshots
//           console.log(doc.id, " => ", doc.data());
//           policies.push(doc.data());
//         });

//         dispatch(setAllPolicies(policies));
//       } catch (error) {
//         console.error("Error fetching policies:", error);
//       }
//     };

//     fetchData();
//   }, [LoginDetails]);

//   return <div> {children}</div>;
// };

// export default BackgroundCatalog;

import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  selectLoginUserDetails,
  setLoginUserDetails,
} from "./slices/LoginUserSlice";
import { db } from "../Firebase/Firebase";
import {
  collection,
  doc,
  onSnapshot,
  or,
  query,
  where,
  getDoc,
} from "firebase/firestore";
import { setAppResources } from "./slices/DatabaseSlice";

const BackgroundCatalog = ({ children }) => {
  const dispatch = useDispatch();
  const LoginDetails = useSelector(selectLoginUserDetails);

  useEffect(() => {
    if (!LoginDetails || !LoginDetails?.BankId) {
      return;
    }

    const UserRef = collection(db, "users_db");
    const q = query(
      UserRef,
      or(
        where("BankId", "==", LoginDetails ? LoginDetails?.BankId : "a"),
        where("AccountId", "==", LoginDetails ? LoginDetails?.AccountId : "a")
      )
    );

    const alldata = onSnapshot(q, (querySnapshot) => {
      const items = [];
      querySnapshot.forEach((doc) => {
        items.push(doc.data());
      });

      if (items.length == 0) {
        return;
      }

      if (items.length > 0) {
        dispatch(setLoginUserDetails(items[0]));
      }
    });
    return () => {
      alldata();
    };
  }, []);

  // useEffect(() => {
  //   const fetchResources = async () => {
  //     try {
  //       const appResourcesRef = doc(db, `app_resources`, "admin");
  //       const docSnap = await getDoc(appResourcesRef);

  //       if (!docSnap.data()) {
  //         return;
  //       }

  //       dispatch(setAppResources(docSnap.data()));
  //     } catch (error) {
  //       console.error(error);
  //     }
  //   };

  //   return () => {
  //     fetchResources();
  //   };
  // }, []);

  useEffect(() => {
    const appResourcesRef = collection(db, "app_resources");
    const q = query(appResourcesRef);

    const fetchResources = onSnapshot(q, (querySnapshot) => {
      const items = [];
      querySnapshot.forEach((doc) => {
        items.push(doc.data());
      });

      if (items.length == 0) {
        return;
      }

      if (items.length > 0) {
        dispatch(setAppResources(items[0]));
      }
    });
    return () => {
      fetchResources();
    };
  }, []);

  return <div> {children} </div>;
};

export default BackgroundCatalog;
