export type Gejala = {
    kode: string;
    text: string;
};

export type Rule = {
    id: number;
    jika: string[];
    maka: string
};

export const GEJALA: Gejala[] = [
    {kode: "G01", text: "Apakah Anda selalu terpikir game sepanjang hari?"},
    {kode: "G02", text: "Apakah Anda ambisius, tidak sabaran, mudah putus asa, atau takut gagal dalam bermain game?"},
    {kode: "G03", text: "Apakah Anda pernah bertengkar atau berkonflik dengan orang lain (keluarga, teman, dll) karena waktu yang dihabiskan untuk bermain game?"},
    {kode: "G04", text: "Apakah Anda mengabaikan orang lain (keluarga, teman, dll) karena bermain game?"},
    {kode: "G05", text: "Apakah anda memikirkan permainan game saat sedang belajar?"},
    {kode: "G06", text: "Apakah bermain game membuat Anda kehilangan hal penting seperti karir, pendidikan, atau hal lainnya?"},
    {kode: "G07", text: "Pernahkah Anda mengabaikan aktivitas lainnya (sekolah, pekerjaan, olahraga, dll) demi bermain game?"},
    {kode: "G08", text: "Apakah Anda merasa stres dan tertekan ketika tidak bisa bermain game?"},
    {kode: "G09", text: "Apakah waktu bermain game mengganggu waktu tidur dan makan Anda?"},
    {kode: "G10", text: "Apakah Anda merasa terancam kehilangan kesempatan pendidikan atau pekerjaan karena kebiasaan bermain game?"},
    {kode: "G11", text: "Apakah Anda merasa marah jika diganggu saat sedang bermain game?"},
    {kode: "G12", text: "Apakah Anda rela mengeluarkan uang untuk bermain game?"},
    {kode: "G13", text: "Apakah Anda merasa senang bermain game?"},
    {kode: "G14", text: "Apakah Anda merasa marah ketika tidak bisa bermain game?"},
    {kode: "G15", text: "Apakah Anda merasa resah jika tidak bisa bermain game dan berfikir negatif?"},
    {kode: "G16", text: "Apakah Anda merasa resah setelah bermain game untuk waktu yang lama?"},
    {kode: "G17", text: "Apakah Anda tidak bisa berkonsentrasi saat melakukan suatu pekerjaan?"},
    {kode: "G18", text: "Apakah bermain game sebagai pelarian atau pengalihan untuk menghilangkan perasaan negatif?"},
]

export const DIAGNOSA: Record<string, string> = {
    DG001: "Gangguan Sosial",
    DG002: "Gangguan Kepribadian",
    DG003: "Gangguan Belajar",
    DG004: "Gangguan Kesehatan",
    DG005: "Gangguan Emosional",
    DG006: "Gangguan Kecemasan"
}

export const RULES: Rule[] = [
    {id: 1, jika: ["G01", "G02"], maka: "DG001"},
    {id: 2, jika: ["G03", "G04"], maka: "DG002"},
    {id: 3, jika: ["G05", "G06", "G07"], maka: "DG003"},
    {id: 4, jika: ["G08", "G09", "G10"], maka: "DG004"},
    {id: 5, jika: ["G11", "G12", "G13", "G14"], maka: "DG005"},
    {id: 6, jika: ["G15", "G16", "G17", "G18"], maka: "DG006"}
]

export const SOLUSI: Record<string, string> = {
    DG001: "Atur jadwal bermain dan sisihkan waktu rutin untuk bertemu keluarga dan teman.",
    DG002: "Latih kesabaran dan menerima kekalahan, batasi sesi bermain kompetitif.",
    DG003: "Bermain hanya setelah belajar selesai, gunakan pengingat waktu.",
    DG004: "Jaga jam tidur dan makan teratur, hentikan bermain di malam hari.",
    DG005: "Kenali pemicu emosi, jeda sejenak saat marah, ceritakan ke orang terdekat.",
    DG006: "Cari aktivitas lain untuk mengelola perasaan, pertimbangkan konsultasi ke psikolog."
}