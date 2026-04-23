import { useEffect, useState } from 'react'
import useSWR from 'swr';
import axios from "axios";

const fetcher = (url) => fetch(url).then(res => res.json());

export default function Contact() {
    // const [users, setUsers] = useState([]);

    // useEffect(() => {
    //     fetch('https://jsonplaceholder.typicode.com/users')
    //         .then(res => res.json())
    //         .then(data => setUsers(data))
    //         .catch(err => console.error(err));
    // }, []);

    const { data, error, isLoading } = useSWR(
        "https://jsonplaceholder.typicode.com/users",
        fetcher
    );
    const [contacts, setContacts] = useState([]);
    const [isSubmitting, setIsSubmitting] = useState(false);

    async function addNewContact(e) {
        e.preventDefault();

        const name = e.target.name.value.trim();
        const email = e.target.email.value.trim();

        setIsSubmitting(true);
        try {
            await axios.post(
                "https://jsonplaceholder.typicode.com/users",
                { name, email }
            );

            alert("Success!");

            setContacts(prev => [
                ...prev,
                {
                    id: prev.length + 1,
                    name: name,
                    email: email,
                },
            ]);

            e.target.reset();
        } catch {
            alert("Failed!");
        } finally {
            setIsSubmitting(false);
        }
    }

    if (isLoading) return <p>Loading...</p>;
    if (error) return <p>Error loading users</p>;

    const allContacts = [...data, ...contacts];


    return (
        <div id="contact-container">
            <h1>Contact List</h1>
            <table id="table">
                <thead>
                    <tr>
                        <th>Id</th>
                        <th>Name</th>
                        <th>Email</th>
                    </tr>
                </thead>
                <tbody>
                    {allContacts.map(user => (
                        <tr key={user.id} style={styles.row}>
                            <td style={styles.td}>{user.id}</td>
                            <td style={styles.td}>{user.name}</td>
                            <td style={styles.td}>{user.email}</td>
                        </tr>
                    ))}
                </tbody>
            </table>

            <div style={styles.formCard}>
                <h2 style={styles.formHeading}>Add New Contact</h2>
                <form onSubmit={e => addNewContact(e)} style={styles.form}>
                    <div style={styles.field}>
                        <label htmlFor="name" style={styles.label}>Name</label>
                        <input
                            type="text"
                            id="name"
                            name="name"
                            placeholder="Full name"
                            required
                            style={styles.input}
                        />
                    </div>

                    <div style={styles.field}>
                        <label htmlFor="email" style={styles.label}>Email</label>
                        <input
                            type="email"
                            id="email"
                            name="email"
                            placeholder="email@example.com"
                            required
                            style={styles.input}
                        />
                    </div>

                    <button
                        type="submit"
                        disabled={isSubmitting}
                        style={{
                            ...styles.button,
                            ...(isSubmitting ? styles.buttonDisabled : {}),
                        }}
                    >
                        {isSubmitting ? "Submitting…" : "Submit"}
                    </button>
                </form>
            </div>
        </div>
    )
}

/* ── Styles ── */
const styles = {
    page: { fontFamily: "'Segoe UI', sans-serif", maxWidth: 700, margin: "40px auto", padding: "0 20px" },
    heading: { fontSize: 26, color: "#1e293b", marginBottom: 20 },

    table: { width: "100%", borderCollapse: "collapse", borderRadius: 10, overflow: "hidden", boxShadow: "0 1px 6px rgba(0,0,0,0.09)" },
    theadRow: { background: "#6366f1" },
    th: { padding: "12px 16px", color: "#fff", textAlign: "left", fontWeight: 600, fontSize: 13, letterSpacing: "0.05em", textTransform: "uppercase" },
    row: { borderBottom: "1px solid #e2e8f0" },
    td: { padding: "11px 16px", color: "#334155", fontSize: 14 },

    card: { marginTop: 40, background: "#f8fafc", border: "1px solid #e2e8f0", borderRadius: 12, padding: "28px 32px", boxShadow: "0 2px 8px rgba(0,0,0,0.06)" },
    cardHeading: { margin: "0 0 20px", fontSize: 17, color: "#1e293b" },
    form: { display: "flex", flexDirection: "column", gap: 16 },
    field: { display: "flex", flexDirection: "column", gap: 6 },
    label: { fontSize: 12, fontWeight: 700, color: "#64748b", textTransform: "uppercase", letterSpacing: "0.06em" },
    input: { padding: "10px 14px", border: "1px solid #cbd5e1", borderRadius: 8, fontSize: 14, background: "#fff", outline: "none" },
    btn: { padding: "11px 0", background: "#6366f1", color: "#fff", border: "none", borderRadius: 8, fontSize: 15, fontWeight: 600, cursor: "pointer" },
    btnDisabled: { background: "#a5b4fc", cursor: "not-allowed" },
};
