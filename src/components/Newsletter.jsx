import { useState } from 'react'

export default function Newsletter() {
    const [email, setEmail] = useState('')
    const [done, setDone] = useState(false)

    const handleSubmit = (e) => {
        e.preventDefault()
        setDone(true)
    }

    return (
        <div className="newsletter">
            <h2>Få veckans bakverk i inkorgen</h2>
            {done ? (
                <p>Tack! Vi hör av oss snart.</p>
            ) : (
                <form className="newsletter-form" onSubmit={handleSubmit}>
                    <label htmlFor="newsletter-email">E-postadress</label>
                    <input
                        id="newsletter-email"
                        type="email"
                        placeholder="Din e-postadress"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                    />
                    <button className="btn btn-primary" type="submit">
                        Prenumerera
                    </button>
                </form>
            )}
        </div>
    )
}
