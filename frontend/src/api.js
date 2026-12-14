const API_URL = "http://127.0.0.1:8000";

export async function registerUser(email, password) {
    const response = await fetch(`${API_URL}/register`, {
        method: "POST",
        headers: {"Content-Type": "application/json" },
        body: JSON.stringify({ email, password}),
    });
    if (!response.ok) {
        const error = await response.json();
        throw new Error(error.detail || "Registration failed");
    }
    return response.json();
}

export async function loginUser(email, password) {
    const formData = new URLSearchParams();
    formData.append("username", email);
    formData.append("password", password);

    const response = await fetch(`${API_URL}/login`, {
        method: "POST",
        headers: {"Content-Type": "application/x-www-form-urlencoded"},
        body: formData,
    });
    if (!response.ok) {
        const error = await response.json();
        throw new Error(error.detail || "Login failed");
    }
    return response.json();
}

export async function getTasks(token) {
    const response = await fetch(`{${API_URL}/tasks`, {
        headers: {Authorization: `Bearer ${token}`},
    });
    if (!response.ok) throw new Error("Failed to fetch tasks");
    return response.json();
}

export async function createTask(token, title) {
    const response = await fetch(`${API_URL}/tasks`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ title }),
    });
    if (!response.ok) throw new Error("Failed to create task");
    return response.json();
}

export async function toggleTask(token, taskId, completed) {
    const response = await fetch(`${API_URL}/tasks/${taskId}`, {
        method: "PATCH",
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ completed }),
    });
    if (!response.ok) throw new Error("Failed to update task");
    return response.json();   
}

export async function deleteTask(token, taskId) {
    const response = await fetch(`${API_URL}/tasks/${taskId}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}`},
    });
    if (!response.ok) throw new Error("Failed to delete task");
}