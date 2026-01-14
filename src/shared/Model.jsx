export default function Model( {closeModel} ) {
  return (
  <div className="parent-model">
            <form className={`model`}>
            <div
              className="close"
              onClick={() => {
                closeModel()
              }}
            >
              X
            </div>
            {/* <input
              onChange={(eo) => {
                setResetPassword(eo.target.value);
              }}
              required
              placeholder="email:"
              type="email"
            />
            <button
              onClick={(eo) => {
                resetPassBTN(eo);
              }}
            >
              Reset password
            </button>
            {resetEmail && (
              <p className="reset-email">
                Please check your email to reset password
              </p>
            )} */}
          </form>
        </div>
  )
}
