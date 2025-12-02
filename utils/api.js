export async function fetchUsers() {
  const res = await fetch('https://dummyjson.com/users');
  if (!res.ok) throw new Error('Failed fetching users');
  return res.json(); 
}

export async function fetchUserById(id) {
  const res = await fetch(`https://dummyjson.com/users/${id}`);
  if (!res.ok) throw new Error('Failed fetching user');
  return res.json();
}

export async function fetchCategories() {
  const res = await fetch('https://dummyjson.com/products/categories');
  if (!res.ok) throw new Error('Failed fetching categories');
  return res.json();
}
