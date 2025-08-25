import { useState } from "react";
import { useForm, usePage } from "@inertiajs/react";
import DashboardLayout from "@/Layouts/DashboardLayout";
import {
    Breadcrumb as BreadcrumbItemType,
    Platform,
    PlatformType,
    User,
} from "@/types";
import { Button } from "@/Components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/Components/ui/card";
import { Input } from "@/Components/ui/input";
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
import {
    DropdownMenu,
    DropdownMenuCheckboxItem,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/Components/ui/dropdown-menu";

type PagePropsItem = {
    auth: {
        user: User;
        roles: string[];
    };
    dataPlatform: PlatformType[];
    platform: Platform[];
};

const AppUpload = () => {
    const { dataPlatform, platform = [] } = usePage<PagePropsItem>().props;
    // // console.log(dataPlatform);
    // console.log(platform);
    // console.log(dataPlatform);

    const [selectedPlatforms, setSelectedPlatforms] = useState<{
        [key: string]: number[];
    }>({});
    const [selectedFile, setSelectedFile] = useState<File | null>(null);
    const [scheduleDate, setScheduleDate] = useState<Date>();
    const [scheduleTime, setScheduleTime] = useState("");

    const { data, setData, post, reset } = useForm({
        title: "",
        description: "",
        hashtags: "",
        file: null as File | null,
        schedule_date: "",
        schedule_time: "",
        action: "",
        platforms: {} as { [key: string]: number[] },
    });

    const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0] || null;
        setSelectedFile(file);
        setData("file", file);
    };

    const handlePlatformSelect = (platformId: string, pageId: number) => {
        setSelectedPlatforms((prev) => {
            const prevSelected = prev[platformId] || [];
            const updated = prevSelected.includes(pageId)
                ? prevSelected.filter((id) => id !== pageId)
                : [...prevSelected, pageId];
            const newState = { ...prev, [platformId]: updated };
            setData("platforms", newState);
            return newState;
        });
    };

    const handleSubmit = (action: "draft" | "schedule") => {
        setData("action", action);
        if (scheduleDate) setData("schedule_date", scheduleDate.toISOString());
        if (scheduleTime) setData("schedule_time", scheduleTime);

        post("/upload", {
            preserveScroll: true,
            onSuccess: () => {
                reset();
                setSelectedFile(null);
                setSelectedPlatforms({});
                setScheduleDate(undefined);
                setScheduleTime("");
            },
        });
    };

    const getFileIcon = (file: File) => {
        if (file.type.startsWith("image/"))
            return <ImageIcon className="w-6 h-6" />;
        if (file.type.startsWith("video/"))
            return <Video className="w-6 h-6" />;
        return <FileText className="w-6 h-6" />;
    };

    const breadcrumbs: BreadcrumbItemType[] = [
        { title: "Home", href: "/dashboard" },
        { title: "Upload Konten", href: "/upload" },
    ];

    return (
        <DashboardLayout tittle="Upload Konten" breadcrumbs={breadcrumbs}>
            <Card className="w-full">
                <CardHeader>
                    <CardTitle className="text-2xl">Buat Konten Baru</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                    {/* Platform Selection */}
                    <div className="space-y-3">
                        <label>Pilih Platform Sosial Media</label>
                        <div className="flex flex-wrap gap-2">
                            {platform.map((platform) => {
                                return (
                                    <DropdownMenu key={platform.id}>
                                        <DropdownMenuTrigger asChild>
                                            <Button
                                                variant={
                                                    selectedPlatforms[
                                                        platform.id
                                                    ]?.length
                                                        ? "default"
                                                        : "outline"
                                                }
                                                className="flex items-center gap-2"
                                            >
                                                {platform.platform_name}
                                            </Button>
                                        </DropdownMenuTrigger>
                                        <DropdownMenuContent className="w-56">
                                            <DropdownMenuLabel>
                                                Pilih akun{" "}
                                                {platform["platform_name"].toLowerCase()}
                                            </DropdownMenuLabel>
                                            <DropdownMenuSeparator />
                                            {dataPlatform.filter(
                                                (dp) =>
                                                    dp.platform_id ===
                                                    platform["id"].valueOf()
                                            ).length > 0 ? (
                                                dataPlatform
                                                    .filter(
                                                        (dp) =>
                                                            dp.platform_id ===
                                                            platform["id"].valueOf()
                                                    ) // filter akun berdasarkan platform
                                                    .map((dp) => (
                                                        <DropdownMenuCheckboxItem
                                                            key={dp.id}
                                                            checked={selectedPlatforms[
                                                                platform.id
                                                            ]?.includes(dp.id)}
                                                            onCheckedChange={() =>
                                                                handlePlatformSelect(
                                                                    platform.id.toString(),
                                                                    dp.id
                                                                )
                                                            }
                                                        >
                                                            {dp.page_username}
                                                        </DropdownMenuCheckboxItem>
                                                    ))
                                            ) : (
                                                <DropdownMenuItem disabled>
                                                    Tidak ada akun
                                                </DropdownMenuItem>
                                            )}
                                        </DropdownMenuContent>
                                    </DropdownMenu>
                                );
                            })}
                        </div>
                    </div>

                    {/* File Upload */}
                    <div className="space-y-3">
                        <label>Upload File</label>
                        <div className="border-2 border-dashed rounded-lg p-8 text-center hover:border-primary/50">
                            {selectedFile ? (
                                <div className="flex items-center justify-center gap-3">
                                    {getFileIcon(selectedFile)}
                                    <div>
                                        <p>{selectedFile.name}</p>
                                        <p>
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
                                        onClick={() =>
                                            handleFileChange({
                                                target: { files: [] },
                                            } as any)
                                        }
                                    >
                                        Hapus
                                    </Button>
                                </div>
                            ) : (
                                <div>
                                    <Upload className="w-12 h-12 mx-auto text-muted-foreground" />
                                    <input
                                        type="file"
                                        accept="image/*,video/*,.pdf,.doc,.docx"
                                        onChange={handleFileChange}
                                    />
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Content Fields */}
                    <Input
                        placeholder="Judul"
                        value={data.title}
                        onChange={(e) => setData("title", e.target.value)}
                    />
                    <Textarea
                        placeholder="Deskripsi"
                        value={data.description}
                        onChange={(e) => setData("description", e.target.value)}
                    />
                    <Input
                        placeholder="#hashtags"
                        value={data.hashtags}
                        onChange={(e) => setData("hashtags", e.target.value)}
                    />

                    {/* Schedule Section */}
                    <div className="flex gap-3">
                        <Popover>
                            <PopoverTrigger asChild>
                                <Button variant="outline">
                                    <CalendarIcon className="mr-2 h-4 w-4" />
                                    {scheduleDate
                                        ? format(scheduleDate, "PPP", {
                                              locale: id,
                                          })
                                        : "Pilih tanggal"}
                                </Button>
                            </PopoverTrigger>
                            <PopoverContent>
                                <Calendar
                                    mode="single"
                                    selected={scheduleDate}
                                    onSelect={setScheduleDate}
                                    disabled={(date) => date < new Date()}
                                />
                            </PopoverContent>
                        </Popover>
                        <Input
                            type="time"
                            value={scheduleTime}
                            onChange={(e) => setScheduleTime(e.target.value)}
                        />
                    </div>

                    {/* Action Buttons */}
                    <div className="flex gap-3 pt-4">
                        <Button onClick={() => handleSubmit("draft")}>
                            Simpan Draft
                        </Button>
                        <Button
                            onClick={() => handleSubmit("schedule")}
                            disabled={
                                !selectedFile ||
                                Object.keys(selectedPlatforms).length === 0
                            }
                        >
                            {scheduleDate ? "Jadwalkan" : "Posting Sekarang"}
                        </Button>
                    </div>
                </CardContent>
            </Card>
        </DashboardLayout>
    );
};

export default AppUpload;
