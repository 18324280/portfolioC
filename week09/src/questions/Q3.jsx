// Question 3 – Security Audit Using JWT

export default function Q3() {
  return (
    <div className="question">
      <h2>Question 3: Security Audit</h2>

      <div className="question-text">
        <p>A teammate has written the following React Native code to save the JWT after login:</p>
        <pre><code>{`import AsyncStorage from '@react-native-async-storage/async-storage'

async function saveToken(token) {
  await AsyncStorage.setItem('jwt', token)
}`}</code></pre>
        <p>
          Identify the security concern with this approach. What should be used instead, and
          why is it more secure on both iOS and Android?
        </p>
      </div>

      <div className="answer">
        <h3>Your Answer</h3>
                <p>
          The problem is that AsyncStorage does not encrypt what it saves, so the JWT is
          stored as plain text. On a rooted or jailbroken phone, an attacker or malware
          could read the token and use it to access the user's account.
        </p>
        <p>
          The token should be saved with SecureStore instead, using
          SecureStore.setItemAsync('jwt', token).
        </p>
        <p>
          This is more secure on both platforms. On iOS, SecureStore saves the token in the
          Keychain, which is Apple's secure storage. On Android, the token is encrypted
          using the Keystore system, so it is not saved as readable text.
        </p>
      </div>
    </div>
  )
}
