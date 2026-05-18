
.menu-card {
  width: 240px;              /* slightly smaller */
  min-height: 200px;         /* 👈 HALF SIZE */
  background: white;
  border-radius: 8px;
  padding: 8px;              /* 👈 reduce heavily */
  box-shadow: 0 3px 8px rgba(0,0,0,0.08);
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}
.menu-card h2 {
  font-size: 16px;      /* smaller title */
  margin-bottom: 4px;
}

.menu-card:hover {
  transform: translateY(-5px);
}

.caption {
  color: #777;
   font-size: 12px;
  margin-bottom: 5px;
}

.price {
  color: #e63946;
    font-size: 14px;
  margin: 5px 0;
}

.items-title {
  font-weight: bold;
  font-size: 13px;
  margin-bottom: 6px;
}
.menu-buttons {
  display: flex;
  gap: 6px;              /* smaller space */
  margin-top: 8px;       /* reduce top spacing */
}

.menu-buttons button {
  flex: 1;               /* equal width */
  font-size: 11px;       /* smaller text */
  padding: 4px 6px;      /* 👈 smaller height */
  border-radius: 5px;
}

.choose-btn {
  background-color: #2a9d8f;
  color: white;
  border: none;
  padding: 5px 8px;
  border-radius: 6px;
  cursor: pointer;
}

.customize-btn {
  background-color: #264653;
  color: white;
  border: none;
  padding: 5px 8px;
  border-radius: 6px;
  cursor: pointer;
}

.choose-btn:hover {
  background-color: #21867a;
}

.customize-btn:hover {
  background-color: #1b3330;
}