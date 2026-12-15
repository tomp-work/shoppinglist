import type { Item, ItemUpdate, ListDetails, User } from './types.ts';

const baseURL = 'http://localhost:1323'

export const postLogin = async (username: string, password: string): Promise<User> => {
    const response = await fetch(`${baseURL}/api/login`, {
        method: 'POST',
        credentials: 'include',
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            username,
            password
        })
    });
    if (!response.ok) {
        throw new Error('Failed to post login details');
    }
    return await response.json() as User
}

export const getMe = async (): Promise<User> => {
    const response = await fetch(`${baseURL}/api/me`, {
        credentials: 'include',
    })
    if (!response.ok) {
        throw new Error('Failed to get me')
    }
    return await response.json() as User
}

export const postLogout = async () => {
    const response = await fetch(`${baseURL}/api/logout`, {
        credentials: 'include',
        method: 'POST',
    })
    if (!response.ok) {
        throw new Error('Failed to post logout')
    }
    return
}

export const createItem = async (data: Item) => {
    const response = await fetch(`${baseURL}/api/item`, {
        method: "POST",
        credentials: 'include',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
    });
    if (!response.ok) {
        throw new Error('Failed to create item');
    }
    return response.json();
};

export const deleteItem = async (id: string) => {
    const response = await fetch(`${baseURL}/api/item/${id}`, {
        credentials: 'include',
        method: 'DELETE',
    });
    if (!response.ok) {
        console.log('Failed to delete item');
        throw new Error('Failed to delete item');
    }
};

export const moveItemDown = async (id: string) => {
    const response = await fetch(`${baseURL}/api/item/${id}/down`, {
        credentials: 'include',
        method: 'POST',
    });
    if (!response.ok) {
        console.log('Failed to move item down');
        throw new Error('Failed to move item down');
    }
};

export const moveItemUp = async (id: string) => {
    const response = await fetch(`${baseURL}/api/item/${id}/up`, {
        credentials: 'include',
        method: 'POST',
    });
    if (!response.ok) {
        console.log('Failed to move item up');
        throw new Error('Failed to move item up');
    }
};

export const updateItem = async (update: ItemUpdate) => {
    const response = await fetch(`${baseURL}/item/${update.id}`, {
        credentials: 'include',
        method: 'PUT',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({ picked: update.picked }),
    });
    if (!response.ok) {
        throw new Error('Failed to create item');
    }
    return response.json();
};

export const getItemList = async () => {
    const res = await fetch(`${baseURL}/api/item`, {
        credentials: 'include',
    });
    if (!res.ok) {
        console.log('Failed to fetch list items');
        throw new Error('Failed to fetch list items');
    }
    return res.json();
};

export const getListDetails = async () => {
    const res = await fetch(`${baseURL}/api/list`, {
        credentials: 'include',
    });
    if (!res.ok) {
        console.log('Failed to fetch list details');
        throw new Error('Failed to fetch list details');
    }
    return res.json();
};

export const updateListDetails = async (data: ListDetails) => {
    const response = await fetch(`${baseURL}/api/list`, {
        method: "PUT",
        credentials: 'include',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
    });
    if (!response.ok) {
        throw new Error('Failed to create item');
    }
    return response.json();
};
