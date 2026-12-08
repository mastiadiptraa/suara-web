import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  const donor = await prisma.user.upsert({
    where: { id: "user-demo-donatur" },
    update: {},
    create: {
      id: "user-demo-donatur",
      name: "Sari Wulandari",
      email: "sari.wulandari@email.com",
      phone: "081234567891",
      role: "donatur",
      totalDonation: 218000,
    },
  });

  const recipient = await prisma.user.upsert({
    where: { id: "user-demo-penerima" },
    update: {},
    create: {
      id: "user-demo-penerima",
      name: "Siti Rahayu",
      email: "siti.rahayu@sembako.id",
      phone: "081298765432",
      role: "penerima",
      totalDonation: 0,
    },
  });

  const campaigns = [
    {
      id: "bu-siti",
      title: "Warung Sembako Bu Siti",
      category: "Warung",
      region: "Aceh",
      location: "Aceh Tamiang, Aceh",
      collectedAmount: 13450000,
      targetAmount: 21100000,
      daysLeft: 18,
      image: "/images/campaign-bu-siti.png",
      ownerName: "Bu Siti",
      ownerRole: "Pemilik warung · penerima manfaat terverifikasi",
      businessCondition:
        "Warung rusak diterjang banjir bandang. Rak, stok, dan peralatan hilang sehingga usaha berhenti beroperasi.",
      fundNeeds:
        "Stok sembako awal, rak baru, dan timbangan untuk membuka kembali warung.",
      ownerUserId: recipient.id,
    },
    {
      id: "pak-karto",
      title: "Sawah Padi Pak Karto",
      category: "Pertanian",
      region: "Sumatera Barat",
      location: "Agam, Sumatera Barat",
      collectedAmount: 4900000,
      targetAmount: 15800000,
      daysLeft: 25,
      image: "/images/campaign-pak-Karto.jpg",
      ownerName: "Pak Karto",
      ownerRole: "Petani padi · penerima manfaat terverifikasi",
      businessCondition:
        "Lahan sawah terendam lahar dingin dan saluran irigasi rusak total sehingga gagal panen.",
      fundNeeds:
        "Perbaikan saluran irigasi pipa paralon, bibit padi unggul, dan pupuk organik darurat.",
      ownerUserId: null,
    },
    {
      id: "perahu-darma",
      title: "Perahu Jaring Nelayan Darma",
      category: "Perikanan",
      region: "Sulawesi Tengah",
      location: "Donggala, Sulawesi Tengah",
      collectedAmount: 8750000,
      targetAmount: 18000000,
      daysLeft: 12,
      image: "/images/campaign-pak-darma.png",
      ownerName: "Pak Darma",
      ownerRole: "Nelayan tangkap · penerima manfaat terverifikasi",
      businessCondition:
        "Perahu kayu hancur diterjang ombak pasang badai tropis, jaring ikan hanyut terbawa arus.",
      fundNeeds:
        "Perbaikan lambung perahu dan pengadaan jaring tangkap baru untuk melaut kembali.",
      ownerUserId: null,
    },
  ];

  for (const c of campaigns) {
    await prisma.campaign.upsert({
      where: { id: c.id },
      update: {},
      create: c,
    });
  }

  const donations = [
    {
      id: "SUARA-20261105-0048",
      campaignId: "bu-siti",
      amount: 50000,
      method: "QRIS",
      displayDate: "5 Nov 2026, 19.42 WIB",
      status: "Berhasil",
    },
    {
      id: "SUARA-20261028-0021",
      campaignId: "pak-karto",
      amount: 100000,
      method: "QRIS",
      displayDate: "28 Okt 2026, 14.10 WIB",
      status: "Berhasil",
    },
    {
      id: "SUARA-20261020-0092",
      campaignId: "perahu-darma",
      amount: 75000,
      method: "Virtual account",
      displayDate: "20 Okt 2026, 09.15 WIB",
      status: "Direfund",
    },
  ];

  for (const d of donations) {
    const operationalFee = Math.round(d.amount * 0.05);
    const net = d.amount - operationalFee;
    const businessShare = Math.floor(net / 2);
    const personalShare = net - businessShare;

    await prisma.donation.upsert({
      where: { id: d.id },
      update: {},
      create: {
        ...d,
        userId: donor.id,
        operationalFee,
        businessShare,
        personalShare,
      },
    });
  }

  const vouchers = [
    {
      id: "v-1",
      title: "Voucher potongan makan dan minum",
      partnerName: "Nama Mitra A",
      validUntil: "31 Des 2026",
      status: "Ditawarkan",
      code: "CM-48201",
      terms:
        "Tunjukkan kode ini kepada kasir mitra. Satu kode untuk satu kali pakai. Tidak dapat diuangkan. Syarat lengkap mengikuti ketentuan mitra.",
    },
    {
      id: "v-2",
      title: "Voucher makan siang",
      partnerName: "Nama Mitra B",
      validUntil: "2 Nov 2026",
      status: "Dipakai",
      code: "MB-99302",
      terms: "Berlaku untuk paket menu hemat di semua cabang mitra B.",
    },
    {
      id: "v-3",
      title: "Voucher tiket kereta api",
      partnerName: "Nama Mitra C",
      validUntil: "30 Sep 2026",
      status: "Kedaluwarsa",
      code: "KA-10023",
      terms: "Potongan harga tiket keberangkatan kelas bisnis dan eksekutif.",
    },
  ];

  for (const v of vouchers) {
    await prisma.voucher.upsert({
      where: { id: v.id },
      update: {},
      create: {
        ...v,
        userId: donor.id,
      },
    });
  }

  const existingUpdate = await prisma.recipientUpdate.findUnique({
    where: { id: "upd-default-1" },
  });

  if (!existingUpdate) {
    await prisma.recipientUpdate.create({
      data: {
        id: "upd-default-1",
        campaignId: "bu-siti",
        updateType: "Perkembangan usaha",
        stage: "Tahap 2: Pengadaan etalase & stok",
        caption:
          "Etalase baru telah terpasang dan stok awal sembako mulai ditata rapi untuk melayani warga.",
        photoDate: "2026-11-12",
        hasPeopleConsent: true,
        status: "Ditampilkan",
        displayDate: "12 Nov 2026",
        photos: {
          create: [
            {
              id: "sample-1",
              name: "etalase_warung_bu_siti.jpg",
              size: 482000,
              mimeType: "image/jpeg",
              dataUrl: "/images/bu-siti.jpg",
              orderIndex: 0,
            },
          ],
        },
      },
    });
  }

  console.log("Seed database SUARA selesai.");
}

main()
  .catch((err) => {
    console.error("Gagal seed database:", err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
