function Alert({ type = "error", children }) {
  if (!children) return null;

  return (
    <div className={`app-alert ${type === "success" ? "app-alert-success" : "app-alert-error"}`} role="alert">
      {children}
    </div>
  );
}

export default Alert;
