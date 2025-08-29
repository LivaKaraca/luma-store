export async function getUsers() {
  try {
    const response = await fetch('https://dummyjson.com/users');
    if (!response.ok) {
      throw new Error(`API hatası: ${response.status}`);
    }
    const data = await response.json();
    return data.users; // Sadece kullanıcılar dizisini döndürüyoruz
  } catch (error) {
    console.error("Kullanıcı verisi çekilirken bir hata oluştu:", error);
    return []; // Hata durumunda boş bir dizi döndür
  }
}