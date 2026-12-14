const useEmail = (encodedEmail) => {
  return encodedEmail ? atob(encodedEmail) : "";
};

export default useEmail;
