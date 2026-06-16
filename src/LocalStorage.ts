const REGISTERED_USERS = "registered_users";
const ACTIVE_USER = "active_user";

export interface IUserModel {
  name: string;
  username: string;
  password: string;
}

const addNewUser = (user: IUserModel) => {
  const userStr = localStorage.getItem(REGISTERED_USERS) || "[]";
  const users = JSON.parse(userStr) as IUserModel[];
  users.push(user);

  localStorage.setItem(REGISTERED_USERS, JSON.stringify(users));
};

const isUserAlreadyRegistered = (username: string): boolean => {
  const userStr = localStorage.getItem(REGISTERED_USERS) || "[]";
  if (userStr == null) return false;

  const users = JSON.parse(userStr) as IUserModel[];
  const foundUser = users.find((x) => x.username === username);
  return foundUser != null;
};

const getUser = (username: string, password: string): IUserModel | null => {
  const userStr = localStorage.getItem(REGISTERED_USERS) || null;
  if (userStr == null) return null;

  const users = JSON.parse(userStr) as IUserModel[];
  const foundUser = users.find(
    (x) => x.username == username && x.password == password,
  );
  return foundUser ?? null;
};

const updateActiveUser = (user: IUserModel) => {
  localStorage.setItem(ACTIVE_USER, JSON.stringify(user));
};

const getActiveUser = (): IUserModel | null => {
  const activeUser = localStorage.getItem(ACTIVE_USER) || null;
  if (activeUser == null) return null;

  return JSON.parse(activeUser) as IUserModel;
};

const deleteActiveUser = () => {
  localStorage.removeItem(ACTIVE_USER);
};

export {
  addNewUser,
  isUserAlreadyRegistered,
  getUser,
  updateActiveUser,
  getActiveUser,
  deleteActiveUser,
};
