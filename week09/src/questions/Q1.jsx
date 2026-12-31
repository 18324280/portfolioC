// Question 1 – Forms in React Native

export default function Q1() {
  return (
    <div className="question">
      <h2>Question 1: Forms in React Native</h2>

      <div className="question-text">
        <p>
          React Native does not have a <code>&lt;form&gt;</code> element. Looking at the login
          form you built in Prac 6 (<code>LoginForm.jsx</code>), explain how you would rebuild
          it for a mobile app.
        </p>
        <p>
          Which React Native components would replace <code>&lt;form&gt;</code>,{' '}
          <code>&lt;input type="text"&gt;</code>, and <code>&lt;button&gt;</code>? How would
          you handle the submit action without an <code>onSubmit</code> event?
        </p>
      </div>

      <div className="answer">
        <h3>Your Answer</h3>
                <p>
          To rebuild my LoginForm.jsx for mobile, a View would replace the form element
          and hold the fields. A TextInput would replace each input and take the typing,
          and a Button would replace the button element.
        </p>
        <p>
          React Native has no onSubmit, so the button's onPress would run handleSubmit
          instead. The useState and fetch code would mostly stay the same.
        </p>
      </div>
    </div>
  )
}
