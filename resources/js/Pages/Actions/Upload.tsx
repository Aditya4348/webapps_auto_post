import { useState } from "react";
import InputLabel from "@/Components/InputLabel";
import DashboardLayout from "@/Layouts/DashboardLayout";
import { Breadcrumb as BreadcrumbItemType } from "@/types";
import { Button } from "@/Components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/Components/ui/card";
import { Input } from "@/Components/ui/input";
import { Label } from "@/Components/ui/label";
import { Textarea } from "@/Components/ui/textarea";
import { Calendar } from "@/Components/ui/calendar";
import {
    Popover,
    PopoverContent,
    PopoverTrigger,
} from "@/Components/ui/popover";
import {
    CalendarIcon,
    Upload,
    ImageIcon,
    Video,
    FileText,
    Facebook,
    Twitter,
    Youtube,
    Linkedin,
    Instagram,
} from "lucide-react";
import { format } from "date-fns";
import { id } from "date-fns/locale";

const socialPlatforms = [
    {
        id: "instagram",
        name: "Instagram",
        icon: <Instagram />,
        color: "bg-gradient-to-r from-purple-500 to-pink-500",
    },
    {
        id: "facebook",
        name: "Facebook",
        icon: <Facebook />,
        color: "bg-blue-600",
    },
    { id: "twitter", name: "Twitter", icon: <Twitter />, color: "bg-sky-500" },
    {
        id: "linkedin",
        name: "LinkedIn",
        icon: <Linkedin />,
        color: "bg-blue-700",
    },
    { id: "tiktok", name: "TikTok", icon: "🎵", color: "bg-black" },
    { id: "youtube", name: "YouTube", icon: <Youtube />, color: "bg-red-600" },
];

const AppUpload = () => {
    const [selectedPlatforms, setSelectedPlatforms] = useState<string[]>([]);
    const [selectedFile, setSelectedFile] = useState<File | null>(null);
    const [scheduleDate, setScheduleDate] = useState<Date>();
    const [scheduleTime, setScheduleTime] = useState("");
    const [formData, setFormData] = useState({
        title: "",
        description: "",
        hashtags: "",
    });

    const handlePlatformToggle = (platformId: string) => {
        setSelectedPlatforms((prev) =>
            prev.includes(platformId)
                ? prev.filter((id) => id !== platformId)
                : [...prev, platformId]
        );
    };

    const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (file) {
            setSelectedFile(file);
        }
    };

    const handleInputChange = (field: string, value: string) => {
        setFormData((prev) => ({ ...prev, [field]: value }));
    };

    const getFileIcon = (file: File) => {
        if (file.type.startsWith("image/"))
            return <ImageIcon className="w-6 h-6" />;
        if (file.type.startsWith("video/"))
            return <Video className="w-6 h-6" />;
        return <FileText className="w-6 h-6" />;
    };

    const handleSubmit = (action: "draft" | "schedule") => {
        console.log("[v0] Form submission:", {
            action,
            platforms: selectedPlatforms,
            file: selectedFile?.name,
            formData,
            scheduleDate,
            scheduleTime,
        });
        // Handle form submission logic here
    };

    const breadcrumbs: BreadcrumbItemType[] = [
        {
            title: "Home",
            href: "/dashboard",
        },
        {
            title: "Upload Konten",
            href: "/upload",
        },
    ];

    return (
        <DashboardLayout tittle="Upload Konten" breadcrumbs={breadcrumbs}>
            <Card className="w-full">
                <CardHeader>
                    <CardTitle className="text-2xl text-card-foreground">
                        Buat Konten Baru
                    </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                    {/* Platform Selection */}
                    <div className="space-y-3">
                        <InputLabel className="text-base font-semibold">
                            Pilih Platform Sosial Media
                        </InputLabel>
                        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                            {socialPlatforms.map((platform) => (
                                <Button
                                    key={platform.id}
                                    variant={
                                        selectedPlatforms.includes(platform.id)
                                            ? "default"
                                            : "outline"
                                    }
                                    className={`h-16 flex flex-col items-center justify-center gap-2 ${
                                        selectedPlatforms.includes(platform.id)
                                            ? "bg-primary text-primary-foreground"
                                            : "hover:bg-muted"
                                    }`}
                                    onClick={() =>
                                        handlePlatformToggle(platform.id)
                                    }
                                >
                                    <span className="text-xl">
                                        {platform.icon}
                                    </span>
                                    <span className="text-sm font-medium">
                                        {platform.name}
                                    </span>
                                </Button>
                            ))}
                        </div>
                    </div>

                    {/* File Upload */}
                    <div className="space-y-3">
                        <InputLabel className="text-base font-semibold">
                            Upload File
                        </InputLabel>

                        <div className="border-2 border-dashed border-border rounded-lg p-8 text-center hover:border-primary/50 transition-colors">
                            {selectedFile ? (
                                <div className="flex items-center justify-center gap-3">
                                    {getFileIcon(selectedFile)}
                                    <div className="text-left">
                                        <p className="font-medium text-foreground">
                                            {selectedFile.name}
                                        </p>
                                        <p className="text-sm text-muted-foreground">
                                            {(
                                                selectedFile.size /
                                                1024 /
                                                1024
                                            ).toFixed(2)}{" "}
                                            MB
                                        </p>
                                    </div>
                                    <Button
                                        variant="outline"
                                        size="sm"
                                        onClick={() => setSelectedFile(null)}
                                    >
                                        Hapus
                                    </Button>
                                </div>
                            ) : (
                                <div className="space-y-4">
                                    <Upload className="w-12 h-12 mx-auto text-muted-foreground" />
                                    <div>
                                        <p className="text-lg font-medium text-foreground mb-2">
                                            Drag & drop file atau klik tombol di
                                            bawah
                                        </p>
                                        <p className="text-sm text-muted-foreground">
                                            Mendukung gambar, video, dan dokumen
                                            (Max 50MB)
                                        </p>
                                    </div>

                                    {/* Hidden input untuk file */}
                                    <input
                                        type="file"
                                        accept="image/*,video/*,.pdf,.doc,.docx"
                                        onChange={handleFileChange}
                                        id="file-upload"
                                        className="border-none bg-transparent p-0 outline-none ring-0 focus:ring-0"
                                    />
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Content Fields */}
                    <div className="grid gap-4">
                        <div className="space-y-2">
                            <Label
                                htmlFor="title"
                                className="text-base font-semibold"
                            >
                                Judul
                            </Label>
                            <Input
                                id="title"
                                placeholder="Masukkan judul konten..."
                                value={formData.title}
                                onChange={(e) =>
                                    handleInputChange("title", e.target.value)
                                }
                                className="bg-input"
                            />
                        </div>

                        <div className="space-y-2">
                            <Label
                                htmlFor="description"
                                className="text-base font-semibold"
                            >
                                Deskripsi
                            </Label>
                            <Textarea
                                id="description"
                                placeholder="Tulis deskripsi konten Anda..."
                                rows={4}
                                value={formData.description}
                                onChange={(e) =>
                                    handleInputChange(
                                        "description",
                                        e.target.value
                                    )
                                }
                                className="bg-input resize-none"
                            />
                        </div>

                        <div className="space-y-2">
                            <Label
                                htmlFor="hashtags"
                                className="text-base font-semibold"
                            >
                                Hashtags
                            </Label>
                            <Input
                                id="hashtags"
                                placeholder="#contoh #hashtag #sosmed"
                                value={formData.hashtags}
                                onChange={(e) =>
                                    handleInputChange(
                                        "hashtags",
                                        e.target.value
                                    )
                                }
                                className="bg-input"
                            />
                            <p className="text-xs text-muted-foreground">
                                Pisahkan hashtag dengan spasi
                            </p>
                        </div>
                    </div>

                    {/* Schedule Section */}
                    <div className="space-y-3">
                        <Label className="text-base font-semibold">
                            Jadwal Posting
                        </Label>
                        <div className="flex flex-col sm:flex-row gap-3">
                            <Popover>
                                <PopoverTrigger asChild>
                                    <Button
                                        variant="outline"
                                        className="justify-start text-left font-normal bg-input"
                                    >
                                        <CalendarIcon className="mr-2 h-4 w-4" />
                                        {scheduleDate
                                            ? format(scheduleDate, "PPP", {
                                                  locale: id,
                                              })
                                            : "Pilih tanggal"}
                                    </Button>
                                </PopoverTrigger>
                                <PopoverContent
                                    className="w-auto p-0"
                                    align="start"
                                >
                                    <Calendar
                                        mode="single"
                                        selected={scheduleDate}
                                        onSelect={setScheduleDate}
                                        disabled={(date) => date < new Date()}
                                        initialFocus
                                    />
                                </PopoverContent>
                            </Popover>

                            <Input
                                type="time"
                                value={scheduleTime}
                                onChange={(e) =>
                                    setScheduleTime(e.target.value)
                                }
                                className="bg-input sm:w-40"
                            />
                        </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex flex-col sm:flex-row gap-3 pt-4">
                        <Button
                            variant="outline"
                            className="flex-1 bg-transparent"
                            onClick={() => handleSubmit("draft")}
                        >
                            Simpan sebagai Draft
                        </Button>
                        <Button
                            type="submit"
                            className="flex-1 bg-primary hover:bg-primary/90 cursor-pointer"
                            onClick={() => handleSubmit("schedule")}
                            disabled={
                                selectedPlatforms.length === 0 || !selectedFile
                            }
                        >
                            {scheduleDate
                                ? "Jadwalkan Posting"
                                : "Posting Sekarang"}
                        </Button>
                    </div>

                    {/* Selected Platforms Preview */}
                    {selectedPlatforms.length > 0 && (
                        <div className="bg-muted rounded-lg p-4">
                            <p className="text-sm font-medium text-muted-foreground mb-2">
                                Akan diposting ke:
                            </p>
                            <div className="flex flex-wrap gap-2">
                                {selectedPlatforms.map((platformId) => {
                                    const platform = socialPlatforms.find(
                                        (p) => p.id === platformId
                                    );
                                    return (
                                        <span
                                            key={platformId}
                                            className="inline-flex items-center gap-1 px-3 py-1 bg-primary text-primary-foreground rounded-full text-sm"
                                        >
                                            <span>{platform?.icon}</span>
                                            {platform?.name}
                                        </span>
                                    );
                                })}
                            </div>
                        </div>
                    )}
                </CardContent>
            </Card>
        </DashboardLayout>
    );
};

export default AppUpload;
