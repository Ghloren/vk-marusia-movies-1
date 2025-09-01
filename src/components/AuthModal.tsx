
import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { login, register, getProfile } from "../services/authService";
import { loginSuccess } from "../store/userSlice";
import styles from "../styles/AuthModal.module.scss";
import marusia_black from "../assets/svg/marusia_black.svg";
import icon_mail from "../assets/svg/icon_mail.svg";
import icon_password from "../assets/svg/icon_password.svg";
import icon_user from "../assets/svg/icon_user.svg";
import close_svg from "../assets/svg/close_svg.svg";

interface AuthModalProps {
  onClose: () => void;
}

const AuthModal: React.FC<AuthModalProps> = ({ onClose }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [isRegistrationSuccess, setIsRegistrationSuccess] = useState(false);
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    confirmPassword: "",
    name: "",
    surname: "",
  });
  const [fieldErrors, setFieldErrors] = useState({
    email: false,
    password: false,
    confirmPassword: false,
    name: false,
    surname: false,
  });
  const [formError, setFormError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const validateForm = () => {
    const newErrors = {
      email: !formData.email,
      password: !formData.password,
      confirmPassword: !isLogin && (!formData.confirmPassword || formData.password !== formData.confirmPassword),
      name: !isLogin && !formData.name,
      surname: !isLogin && !formData.surname,
    };

    setFieldErrors(newErrors);

    const hasErrors = Object.values(newErrors).some((error) => error);

    if (hasErrors) {
      if (newErrors.email || newErrors.password) {
        setFormError("Все поля обязательны для заполнения");
      } else if (newErrors.confirmPassword) {
        setFormError("Пароли не совпадают");
      } else if (newErrors.name || newErrors.surname) {
        setFormError("Заполните все обязательные поля");
      }
      return false;
    }

    setFormError("");
    return true;
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    setFieldErrors((prev) => ({ ...prev, [field]: false }));
    setFormError("");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    if (!validateForm()) {
      setIsLoading(false);
      return;
    }

    try {
      if (isLogin || isRegistrationSuccess) {
        await login({
          email: formData.email,
          password: formData.password,
        });

        const userData = await getProfile();
        dispatch(loginSuccess(userData));
        onClose();
        navigate("/account");
      } else {
        await register({
          email: formData.email,
          password: formData.password,
          name: formData.name,
          surname: formData.surname,
        });
        setIsRegistrationSuccess(true);
      }
    } catch (err) {
      setFormError(
        isLogin || isRegistrationSuccess
          ? "Неверный email или пароль"
          : "Ошибка регистрации. Возможно, email уже используется"
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className={styles.modalOverlay}>
      <div className={styles.modalContainer}>
        <button className={styles.closeButton} onClick={onClose}>
          <img src={close_svg} alt="Закрыть" className={styles.closeIcon_svg} />
        </button>
        <div className={styles.logoWrapper}>
          <img src={marusia_black} alt="Логотип" className={styles.logo} />
        </div>
        {isRegistrationSuccess ? (
          <div className={styles.successContainer}>
            <h2 className={styles.successTitle}>Регистрация завершена</h2>
            <p className={styles.successText}>
              Используйте вашу электронную почту {formData.email} для входа
            </p>
            <button
              onClick={handleSubmit}
              disabled={isLoading}
              className={styles.primaryButton}
            >
              {isLoading ? "Загрузка..." : "Войти"}
            </button>
          </div>
        ) : (
          <div className={styles.formContainer}>
            <h2 className={styles.formTitle}>
              {isLogin ? "Вход" : "Регистрация"}
            </h2>
            {formError && <div className={styles.error}>{formError}</div>}
            <form onSubmit={handleSubmit} className={styles.form}>
              <div
                className={`${styles.inputWithIcon} ${
                  fieldErrors.email ? styles.errorInput : ""
                }`}
              >
                <img src={icon_mail} alt="Почта" className={styles.inputIcon} />
                <input
                  type="email"
                  placeholder="Электронная почта"
                  value={formData.email}
                  onChange={(e) => handleInputChange("email", e.target.value)}
                  className={styles.inputField}
                 
                />
              </div>
              {!isLogin && (
                <>
                  <div
                    className={`${styles.inputWithIcon} ${
                      fieldErrors.name ? styles.errorInput : ""
                    }`}
                  >
                    <img src={icon_user} alt="Имя" className={styles.inputIcon} />
                    <input
                      type="text"
                      placeholder="Имя"
                      value={formData.name}
                      onChange={(e) => handleInputChange("name", e.target.value)}
                      className={styles.inputField}
                   
                    />
                  </div>
                  <div
                    className={`${styles.inputWithIcon} ${
                      fieldErrors.surname ? styles.errorInput : ""
                    }`}
                  >
                    <img src={icon_user} alt="Фамилия" className={styles.inputIcon} />
                    <input
                      type="text"
                      placeholder="Фамилия"
                      value={formData.surname}
                      onChange={(e) => handleInputChange("surname", e.target.value)}
                      className={styles.inputField}
                    />
                  </div>
                </>
              )}
              <div
                className={`${styles.inputWithIcon} ${
                  fieldErrors.password ? styles.errorInput : ""
                }`}
              >
                <img src={icon_password} alt="Пароль" className={styles.inputIcon} />
                <input
                  type="password"
                  placeholder="Пароль"
                  value={formData.password}
                  onChange={(e) => handleInputChange("password", e.target.value)}
                  className={styles.inputField}
               
                />
              </div>
              {!isLogin && (
                <div
                  className={`${styles.inputWithIcon} ${
                    fieldErrors.confirmPassword ? styles.errorInput : ""
                  }`}
                >
                  <img src={icon_password} alt="Пароль" className={styles.inputIcon} />
                  <input
                    type="password"
                    placeholder="Подтвердите пароль"
                    value={formData.confirmPassword}
                    onChange={(e) => handleInputChange("confirmPassword", e.target.value)}
                    className={styles.inputField}
               
                  />
                </div>
              )}
              <div className={styles.buttonsWrapper}>
                <button
                  type="submit"
                  disabled={isLoading}
                  className={styles.primaryButton}
                >
                  {isLoading
                    ? "Загрузка..."
                    : isLogin
                    ? "Войти"
                    : "Зарегистрироваться"}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setIsLogin(!isLogin);
                    setFormError("");
                    setFieldErrors({
                      email: false,
                      password: false,
                      confirmPassword: false,
                      name: false,
                      surname: false,
                    });
                  }}
                  className={styles.secondaryButton}
                >
                  {isLogin
                    ? "Регистрация"
                    : "У меня есть пароль"}
                </button>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};

export default AuthModal;
