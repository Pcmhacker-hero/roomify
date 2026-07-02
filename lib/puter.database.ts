import puter from "@heyputer/puter.js";

/**
 * Save data to Puter's Key-Value store (Database)
 * @param key The unique key for your data
 * @param data The payload you want to save
 */
export const saveToDatabase = async <T>(key: string, data: T): Promise<void> => {
    try {
        const payload = typeof data === 'string' ? data : JSON.stringify(data);
        await puter.kv.set(key, payload);
    } catch (error) {
        console.error(`Error saving ${key} to Puter database:`, error);
        throw error;
    }
};

/**
 * Retrieve data from Puter's Key-Value store
 * @param key The unique key to retrieve
 */
export const getFromDatabase = async <T>(key: string): Promise<T | null> => {
    try {
        const data = await puter.kv.get<string>(key);
        if (!data) return null;
        
        try {
            return JSON.parse(data) as T;
        } catch {
            return data as unknown as T; // Return as string if it wasn't JSON
        }
    } catch (error) {
        console.error(`Error retrieving ${key} from Puter database:`, error);
        return null;
    }
};

/**
 * Delete a record from the database
 */
export const deleteFromDatabase = async (key: string): Promise<void> => {
    try {
        await puter.kv.del(key);
    } catch (error) {
        console.error(`Error deleting ${key} from Puter database:`, error);
        throw error;
    }
};
