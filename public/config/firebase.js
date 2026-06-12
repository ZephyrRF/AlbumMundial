const firebaseConfig = {
  apiKey:            "AIzaSyCLuF2yquT9s9ib4kr_wf7K0_o9frOv4Hc",
  authDomain:        "electiva-iv-mundial.firebaseapp.com",
  projectId:         "electiva-iv-mundial",
  storageBucket:     "electiva-iv-mundial.firebasestorage.app",
  messagingSenderId: "693038439427",
  appId:             "1:693038439427:web:a039910fd4606b861c0236",
};

firebase.initializeApp(firebaseConfig);

const auth = firebase.auth();
const db   = firebase.firestore();
