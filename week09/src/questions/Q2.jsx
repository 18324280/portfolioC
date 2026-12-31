// Question 2 – Storage and JWT on Mobile

export default function Q2() {
  return (
    <div className="question">
      <h2>Question 2: Storage on Mobile</h2>

      <div className="question-text">
        <p>
          <code>sessionStorage</code> and <code>localStorage</code> do not exist in React
          Native. In Prac 7 you stored the JWT in <code>sessionStorage</code> so the user
          stayed logged in.
        </p>
        <p>
          Explain why browser storage APIs are unavailable on mobile, and name the React
          Native library that replaces them. What is the difference between{' '}
          <code>AsyncStorage</code> and <code>SecureStore</code>, and which would you use
          for a JWT token? Why?
        </p>
      </div>

      <div className="answer">
        <h3>Your Answer</h3>
                <p>
          sessionStorage and localStorage are provided by the web browser. A React Native
          app does not run in a browser, so they are not available. The library that
          replaces them is AsyncStorage.
        </p>
        <p>
          The difference is that AsyncStorage saves data unencrypted, so it suits things
          that are not sensitive, like a theme setting. SecureStore encrypts the data
          before saving it on the device.
        </p>
        <p>
          I would use SecureStore for the JWT, because anyone who gets the token could use
          it to act as that user.
        </p>
      </div>
    </div>
  )
}
