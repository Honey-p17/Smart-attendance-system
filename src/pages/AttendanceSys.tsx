import { useState, useEffect, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import Webcam from "react-webcam";
    import { 
    Camera, 
    CheckCircle, 
    XCircle, 
    Clock, 
    User, 
    Calendar, 
    QrCode,
    Scan,
    UserCheck,
    MapPin,
    Book,
    Settings,
    History
    } from 'lucide-react';

    interface AttendanceRecord {
    date: string;
    status: 'present' | 'absent' | 'late';
    time: string;
    subject: string;
    }
import axios from 'axios'
import Navbar from '@/components/Navbar';
export const AttendanceSystem = () => {
        const webcamRef = useRef(null);
        const[message,setMessage]=useState('')
        const [isScanning, setIsScanning] = useState(false);
        const [attendanceStatus, setAttendanceStatus] = useState<'scanning' | 'success' | 'failed' | null>(null);
        const [currentTime, setCurrentTime] = useState(new Date());
    
        const [name,setName]=useState('')
        const [email,setEmail]=useState('')
        const[department,setDepartment]=useState('')
        const[roll_no,setRollno]=useState('')

        useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const handleStartScanning = () => {
    setIsScanning(true);
    setAttendanceStatus('scanning');
    
    // Simulate scanning process
    setTimeout(() => {
      setAttendanceStatus('success');
      setIsScanning(false);
    }, 3000);
  };

  const handleSubmitAttendance = () => {
    setAttendanceStatus(null);
   
  };

const captureAndSend = async () => {
  if (!webcamRef.current) return;

  const imageSrc = webcamRef.current.getScreenshot();

  if (!imageSrc) {
    setMessage("Could not capture image.");
    return;
  }

  const byteString = atob(imageSrc.split(',')[1]);
  const mimeString = imageSrc.split(',')[0].split(':')[1].split(';')[0];
  const ab = new ArrayBuffer(byteString.length);
  const ia = new Uint8Array(ab);
  for (let i = 0; i < byteString.length; i++) {
    ia[i] = byteString.charCodeAt(i);
  }
  const blob = new Blob([ab], { type: mimeString });

  const formData = new FormData();
  formData.append("photo", blob, "webcam.jpg");

  try {
    const response = await axios.post("http://127.0.0.1:8000/attendance", formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });
    
    const { message, student } = response.data;
    setMessage(message);
    setName(student.name);
    setEmail(student.email);
    setDepartment(student.department);
    setRollno(student.roll_no);

    // Reset attendance status so the Scan button works again
    setAttendanceStatus(null);

  } catch (error) {
    setMessage(error.response?.data?.detail || "Error marking attendance");
    setAttendanceStatus(null); 
  }
};


  return (
    <div className="min-h-screen bg-background text-foreground">

      <Navbar/>
    

      <div className="max-w-7xl mt-20 mx-auto px-4 py-6 space-y-6">
      
        <Card className="p-6 bg-card border-border">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="w-16 h-16 bg-gradient-primary rounded-full flex items-center justify-center">
                <User className="h-8 w-8 text-primary-foreground" />
              </div>
              <div>
                <h2 className="text-xl text-muted-foreground font-semibold bg-gradient-text bg-clip-text ">
               Name:   {name}
                </h2>
                <p className="text-muted-foreground">ID: {roll_no}</p>
                <p className="text-sm text-muted-foreground">Email: {email}</p>
              </div>
            </div>
            <div className="text-right">
             
              <div className="flex items-center space-x-2">
                <Book className="h-4 w-4 text-primary" />
                <span className="text-sm text-muted-foreground">Department: {department}</span>
              </div>
            </div>
          </div>
        </Card>

       
          
         <div className="flex justify-center">
  <Card className="p-6 w-full max-w-xl bg-card border-border">
            <h3 className="text-lg font-semibold mb-4 bg-gradient-text bg-clip-text text-transparent">
              Attendance Scanner
            </h3>
            
            <div className="aspect-video bg-secondary rounded-lg relative overflow-hidden mb-4">
              {attendanceStatus === 'scanning' && (
                <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-accent/20 animate-pulse-glow" />
              )}
              
          <Webcam
  audio={false}
  ref={webcamRef}
  screenshotFormat="image/jpeg"
  className="w-full h-full object-cover rounded-lg"
/>

            </div>

            <div className="flex space-x-3">
              <Button
                onClick={handleStartScanning}
                disabled={isScanning || attendanceStatus === 'success'}
                className="flex-1 bg-gradient-primary text-primary-foreground hover:opacity-90"
              >
                {isScanning ? (
                  <>
                    <Scan className="h-4 w-4 mr-2 animate-spin" />
                    Scanning...
                  </>
                ) : (
                  <>
                    <QrCode className="h-4 w-4 mr-2" />
                    Start Scan
                  </>
                )}
              </Button>
              
              {attendanceStatus === 'success' && (
                <Button
                  onClick={captureAndSend}
                  className="bg-gradient-success text-white hover:opacity-90"
                >
                  <UserCheck className="h-4 w-4 mr-2" />
                  Submit
                </Button>
                
              )}
             
              </div>
           {message && (
    <div
      className={`mt-4 ml-36 text-sm font-medium ${
        message.toLowerCase().includes("success") ? "text-green-600" : "text-red-600"
      }`}
    >
      {message}
      </div>
              )}
          </Card>
       
          </div>

        
       
      </div>

      <footer className="border-t mt-10 border-border bg-card mt-auto">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="flex justify-between items-center">
            <div className="text-sm text-muted-foreground">
              <p>&copy; 2024 University Attendance System. Secure and reliable.</p>
            </div>
            <div className="flex space-x-6 text-sm">
              <a href="#" className="text-foreground hover:text-primary transition-colors">
                Support
              </a>
              <a href="#" className="text-foreground hover:text-primary transition-colors">
                Privacy Policy
              </a>
              <a href="#" className="text-foreground hover:text-primary transition-colors">
                Terms of Use
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};