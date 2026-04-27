export type UserListItem = {
  id: string;
  firstName: string;
  lastName: string;
  fullName: string;
  email: string;
  phoneOriginal: string;
  picture: string;
  pictureLarge: string;
  age: number;
  country: string;
  city: string;
  streetLine: string;
};

type RandomUserLocation = {
  street: { number: number; name: string };
  city: string;
  country: string;
};

type RandomUserName = {
  first: string;
  last: string;
};

type RandomUserLogin = {
  uuid: string;
};

type RandomUserPicture = {
  large: string;
  medium: string;
};

type RandomUserDob = {
  age: number;
};

export type RandomUserResult = {
  login: RandomUserLogin;
  name: RandomUserName;
  email: string;
  phone: string;
  cell: string;
  picture: RandomUserPicture;
  dob: RandomUserDob;
  location: RandomUserLocation;
};

export type RandomUserResponse = {
  results: RandomUserResult[];
};
