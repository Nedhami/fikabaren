import { useState } from 'react'

export default function Contact() {
    const [sent, setSent] = useState(false)
    const [form, setForm] = useState({
        name: '',
        email: '',
        subject: 'bestallning',
        message: ''
    })

    const update = (field) => (e) =>
        setForm({ ...form, [field]: e.target.value })

    const handleSubmit = (e) => {
        e.preventDefault()
        if (form.name && form.email) {
            setSent(true)
        }
    }

    return (
        <div className="page">
            <h1 className="page-title">Kontakta oss</h1>
            <div className="contact">
                <div>
                    <p>
                        Vill du beställa tårta, boka lokalen eller bara säga
                        hej? Fyll i formuläret så svarar vi inom ett dygn.
                    </p>
                    {sent ? (
                        <div className="success">
                            Tack för ditt meddelande, {form.name}! Vi återkommer
                            snart.
                        </div>
                    ) : (
                        <form className="form" onSubmit={handleSubmit}>
                            <label htmlFor="name">Namn:</label>
                            <input
                                id="name"
                                value={form.name}
                                onChange={update('name')}
                            />
                            <label htmlFor="email">E-post:</label>
                            <input
                                id="email"
                                value={form.email}
                                onChange={update('email')}
                            />
                            <label htmlFor="subject">Ämne:</label>
                            <select
                                id="subject"
                                value={form.subject}
                                onChange={update('subject')}
                            >
                                <option value="bestallning">
                                    Tårtbeställning
                                </option>
                                <option value="bokning">Boka lokalen</option>
                                <option value="ovrigt">Övrigt</option>
                            </select>
                            <label htmlFor="message">Meddelande:</label>
                            <textarea
                                id="message"
                                rows={6}
                                value={form.message}
                                onChange={update('message')}
                            />
                            <button type="submit" className="btn btn-primary">
                                Skicka meddelande
                            </button>
                        </form>
                    )}
                </div>
                <div>
                    <p>
                        <b>Adress:</b> Kanelgatan 12, 123 45 Bullerby
                    </p>
                    <p>
                        <b>Telefon:</b> 012-345 67 89
                    </p>
                    <p>
                        <b>E-post:</b> hej@fikabaren.se
                    </p>
                    <iframe
                        className="map"
                        title="Karta över Fikabaren"
                        src="https://www.google.com/maps?q=Stortorget%20Stockholm&output=embed"
                    />
                </div>
            </div>
        </div>
    )
}
