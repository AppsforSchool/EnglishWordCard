// Firebase SDK のインポート
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.6.0/firebase-app.js";
import { getAuth, signInWithEmailAndPassword, onAuthStateChanged } from "https://www.gstatic.com/firebasejs/12.6.0/firebase-auth.js";
import { getFirestore, doc, getDoc } from "https://www.gstatic.com/firebasejs/12.6.0/firebase-firestore.js";

// Firebase 設定
const firebaseConfig = {
  apiKey: "AIzaSyBaVboaz5qf3FnWybRgFmVQ20YHU9cq7T0",
  authDomain: "appsforschool-study.firebaseapp.com",
  projectId: "appsforschool-study",
  storageBucket: "appsforschool-study.firebasestorage.app",
  messagingSenderId: "740735293440",
  appId: "1:740735293440:web:3bff8741ada92f25ec60e5"
};

// Firebase 初期化とサービス取得
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

let emailInput, passwordInput, loginButton, errorMessage, appContainer, appRoot;

document.addEventListener('DOMContentLoaded', () => {
  emailInput = document.getElementById('mail-address');
  passwordInput = document.getElementById('password');
  loginButton = document.getElementById('login-button');
  errorMessage = document.getElementById('error-message');

  if (emailInput) emailInput.addEventListener('input', updateLoginButtonState);
  if (passwordInput) passwordInput.addEventListener('input', updateLoginButtonState);
  if (loginButton) loginButton.addEventListener('click', handleLogin);
  updateLoginButtonState();

  onAuthStateChanged(auth, async (user) => {
    if (user) {
      window.location.href = '/app.html';
    }
  });
});

function updateLoginButtonState() {
  if (loginButton) { // loginButtonが存在する場合のみ実行
    // メールアドレスとパスワードの両方に値があるかチェック
    const hasEmail = emailInput && emailInput.value.trim() !== '';
    const hasPassword = passwordInput && passwordInput.value.trim() !== '';
    // 両方入力されていればボタンを有効、そうでなければ無効
    loginButton.disabled = !(hasEmail && hasPassword);
  }
}

const handleLogin = async () => {
  errorMessage.textContent = ''; // エラーメッセージをクリア

  // ログイン処理開始時の視覚的フィードバック
  loginButton.disabled = true; // ボタンを無効化して多重クリックを防ぐ
  loginButton.textContent = 'ログイン中...'; // テキストで処理中であることを表示

  try {
    await signInWithEmailAndPassword(auth, emailInput.value, passwordInput.value);
    // ログイン成功後、onAuthStateChangedリスナーが次の処理を実行する。
    // この場合は画面が切り替わるため、ボタンの状態を元に戻す必要はない。
  } catch (error) {
    errorMessage.textContent = 'ログインに失敗しました。メールアドレスとパスワードを確認してください。';
    console.error("ログインエラー:", error);
    loginButton.disabled = false;
    loginButton.textContent = 'ログイン';
  }
};