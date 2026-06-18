import { useEffect, useState } from 'react';
import Swipe from './swip';
import axios from 'axios';

let API = 'https://to-dos-api.softclub.tj/api/to-dos';

function App() {
    const [user, setUser] = useState([]);
    const [open, setOpen] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');

    const [editOpen, setEditOpen] = useState(false);
    const [editId, setEditId] = useState(null);
    const [editData, setEditData] = useState({ name: '', description: '' });

    async function getUser() {
        try {
            let { data } = await axios.get(API);
            setUser(data.data || []);
        } catch (error) {
            console.error(error);
        }
    }

    async function deleteUser(id) {
        try {
            await axios.delete(`${API}?id=${id}`);
            getUser();
        } catch (error) {
            console.error(error);
        }
    }

    async function addUser(e) {
        e.preventDefault();
        let formData = new FormData();
        if (e.target.Images.files[0]) {
            formData.append('Images', e.target.Images.files[0]);
        }
        formData.append('Name', e.target.Name.value);
        formData.append('Description', e.target.Description.value);

        try {
            await axios.post(API, formData);
            getUser();
            setOpen(false);
            e.target.reset();
        } catch (error) {
            console.error(error);
        }
    }

    const openEditModal = (el) => {
        setEditId(el.id);
        setEditData({ name: el.name || '', description: el.description || '' });
        setEditOpen(true);
    };

    async function handleEditSubmit(e) {
        e.preventDefault();
        let formData = new FormData();
        formData.append('Id', editId);
        formData.append('Name', editData.name);
        formData.append('Description', editData.description);

        if (e.target.Images.files[0]) {
            formData.append('Images', e.target.Images.files[0]);
        }

        try {
            await axios.put(`${API}?id=${editId}`, formData);
            getUser();
            setEditOpen(false);
            setEditId(null);
        } catch (error) {
            console.error(error);
        }
    }

    useEffect(() => {
        getUser();
    }, []);

    const filteredUsers = user.filter((el) => {
        const nameText = el.name ? el.name.toLowerCase() : '';
        const search = searchQuery.toLowerCase();
        return nameText.includes(search);
    });

    return (
        <div className="bg-white py-20 px-4 sm:px-6 lg:px-8 font-sans select-none">
            <div className="max-w-6xl mx-auto flex flex-col md:flex-row md:items-end md:justify-between mb-12 gap-6">
                <div>
                    <h2 className="text-[36px] sm:text-[42px] font-bold text-black tracking-tight leading-tight">
                        My To-Do List
                    </h2>
                    <p className="text-[#64748b] text-[15px] mt-2">
                        Manage your tasks, plans, and daily travel adventures
                    </p>
                </div>

                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full md:w-auto">
                    <div className="relative flex-grow sm:w-64">
                        <input
                            type="text"
                            placeholder="Search tasks..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="w-full bg-[#f1f5f9] border-0 rounded-full pl-5 pr-10 py-3 text-[14px] text-black focus:outline-none focus:ring-2 focus:ring-black"
                        />
                        <span className="absolute right-4 top-3.5 text-gray-400">🔍</span>
                    </div>

                    <button
                        onClick={() => setOpen(true)}
                        className="inline-flex items-center justify-center gap-2 bg-black text-white px-6 py-3 rounded-full text-[14px] font-medium hover:bg-neutral-800 transition-colors duration-200 shadow-sm whitespace-nowrap"
                    >
                        <span>Add New Task</span>
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
                        </svg>
                    </button>
                </div>
            </div>

            {open && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm px-4">
                    <div className="w-full max-w-md bg-white rounded-[24px] shadow-2xl overflow-hidden border border-[#e2e8f0]">
                        <div className="flex items-center justify-between px-6 py-5 border-b border-[#f1f5f9]">
                            <h3 className="text-[20px] font-bold text-black tracking-tight">Create To-do</h3>
                            <button onClick={() => setOpen(false)} className="w-8 h-8 rounded-full bg-[#f1f5f9] flex items-center justify-center text-black font-semibold text-[14px] hover:bg-gray-200 transition-colors">✕</button>
                        </div>
                        <form onSubmit={addUser} className="p-6 space-y-5">
                            <div>
                                <label className="block text-[13px] font-semibold text-black mb-2">Upload Image</label>
                                <input type="file" name="Images" accept="image/*" className="block w-full text-sm text-[#64748b] file:mr-4 file:py-2 file:px-4 file:rounded-xl file:border-0 file:text-[13px] file:font-semibold file:bg-[#f1f5f9] file:text-black hover:file:bg-neutral-200 file:cursor-pointer" />
                            </div>
                            <div>
                                <label className="block text-[13px] font-semibold text-black mb-2">Title / Name</label>
                                <input type="text" name="Name" required placeholder="Enter title..." className="w-full rounded-xl border border-[#e2e8f0] px-4 py-3 text-[14px] text-black focus:outline-none focus:border-black" />
                            </div>
                            <div>
                                <label className="block text-[13px] font-semibold text-black mb-2">Description</label>
                                <textarea name="Description" rows="3" required placeholder="Enter description..." className="w-full rounded-xl border border-[#e2e8f0] px-4 py-3 text-[14px] text-black focus:outline-none focus:border-black resize-none" />
                            </div>
                            <div className="flex items-center justify-end gap-3 pt-2">
                                <button type="button" onClick={() => setOpen(false)} className="px-5 py-2.5 bg-[#f1f5f9] text-black text-[14px] font-semibold rounded-xl hover:bg-neutral-200">Cancel</button>
                                <button type="submit" className="px-5 py-2.5 bg-black text-white text-[14px] font-semibold rounded-xl hover:bg-neutral-800">Save Task</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {editOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm px-4">
                    <div className="w-full max-w-md bg-white rounded-[24px] shadow-2xl overflow-hidden border border-[#e2e8f0]">
                        <div className="flex items-center justify-between px-6 py-5 border-b border-[#f1f5f9]">
                            <h3 className="text-[20px] font-bold text-black tracking-tight">Edit To-do</h3>
                            <button onClick={() => { setEditOpen(false); setEditId(null); }} className="w-8 h-8 rounded-full bg-[#f1f5f9] flex items-center justify-center text-black font-semibold text-[14px] hover:bg-gray-200 transition-colors">✕</button>
                        </div>
                        <form onSubmit={handleEditSubmit} className="p-6 space-y-5">
                            <div>
                                <label className="block text-[13px] font-semibold text-black mb-2">Update Image (Optional)</label>
                                <input type="file" name="Images" accept="image/*" className="block w-full text-sm text-[#64748b] file:mr-4 file:py-2 file:px-4 file:rounded-xl file:border-0 file:text-[13px] file:font-semibold file:bg-[#f1f5f9] file:text-black hover:file:bg-neutral-200 file:cursor-pointer" />
                            </div>
                            <div>
                                <label className="block text-[13px] font-semibold text-black mb-2">Title / Name</label>
                                <input
                                    type="text"
                                    value={editData.name}
                                    onChange={(e) => setEditData({ ...editData, name: e.target.value })}
                                    required
                                    className="w-full rounded-xl border border-[#e2e8f0] px-4 py-3 text-[14px] text-black focus:outline-none focus:border-black"
                                />
                            </div>
                            <div>
                                <label className="block text-[13px] font-semibold text-black mb-2">Description</label>
                                <textarea
                                    value={editData.description}
                                    onChange={(e) => setEditData({ ...editData, description: e.target.value })}
                                    rows="3"
                                    required
                                    className="w-full rounded-xl border border-[#e2e8f0] px-4 py-3 text-[14px] text-black focus:outline-none focus:border-black resize-none"
                                />
                            </div>
                            <div className="flex items-center justify-end gap-3 pt-2">
                                <button type="button" onClick={() => { setEditOpen(false); setEditId(null); }} className="px-5 py-2.5 bg-[#f1f5f9] text-black text-[14px] font-semibold rounded-xl hover:bg-neutral-200">Cancel</button>
                                <button type="submit" className="px-5 py-2.5 bg-black text-white text-[14px] font-semibold rounded-xl hover:bg-neutral-800">Update Task</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {filteredUsers.length > 0 ? (
                    filteredUsers.map((el) => (
                        <div key={el.id} className={`border border-[#e2e8f0] rounded-[32px] overflow-hidden bg-white shadow-sm flex flex-col h-full hover:shadow-md transition-all duration-300 ${el.completed ? 'opacity-60 grayscale-[30%]' : ''}`}>
                            <div className="relative h-[260px] w-full overflow-hidden bg-gray-50">
                                <Swipe images={el.images} />
                                <div className="absolute top-4 left-4 z-10 flex items-center gap-2">
                                    <input
                                        type="checkbox"
                                        checked={el.completed || false}
                                        onChange={() => toggleCheck(el)}
                                        className="w-5 h-5 accent-black rounded-md cursor-pointer"
                                    />
                                    <span className={`text-[12px] font-semibold px-3 py-1 rounded-full shadow-sm ${el.completed ? 'bg-green-100 text-green-800' : 'bg-white text-black'}`}>
                                        {el.completed ? 'Completed' : 'Active Task'}
                                    </span>
                                </div>
                            </div>

                            <div className="p-6 flex flex-col flex-grow">
                                <h3 className={`text-[18px] sm:text-[20px] font-bold text-black mb-3 line-clamp-2 ${el.completed ? 'line-through text-gray-400' : ''}`}>{el.name}</h3>
                                <p className={`text-[#64748b] text-[14px] leading-[1.6] mb-6 flex-grow line-clamp-3 ${el.completed ? 'line-through text-gray-400' : ''}`}>{el.description}</p>

                                <div className="flex items-center justify-between pt-4 border-t border-[#f1f5f9] mt-auto">
                                    <span className="text-black font-semibold text-[13px]">My Task</span>

                                    <div className="flex items-center gap-2">
                                        <button onClick={() => deleteUser(el.id)} className="bg-[#f1f5f9] text-red-600 text-[13px] font-semibold px-3.5 py-2 rounded-xl hover:bg-red-50 hover:text-red-700 transition-colors">Delete</button>
                                        <button onClick={() => openEditModal(el)} className="bg-[#f1f5f9] text-green-600 text-[13px] font-semibold px-3.5 py-2 rounded-xl hover:bg-green-50 hover:text-green-700 transition-colors">Edit</button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))
                ) : (
                    <div className="col-span-full text-center py-12">
                        <p className="text-[#64748b] text-[16px] font-medium">No tasks found.</p>
                    </div>
                )}
            </div>
        </div>
    );
}

export default App;