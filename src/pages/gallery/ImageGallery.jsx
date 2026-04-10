import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Dialog, DialogContent, DialogHeader, DialogTitle, } from '@/components/ui/dialog';
import { Upload, Search, Image, Download, Trash2, X, ChevronLeft, ChevronRight, } from 'lucide-react';
import { mockGalleryImages, mockJobs, mockClients } from '@/data/mockData';
export default function ImageGallery() {
    const navigate = useNavigate();
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedImage, setSelectedImage] = useState(null);
    const [lightboxOpen, setLightboxOpen] = useState(false);
    const [currentImageIndex, setCurrentImageIndex] = useState(0);
    const [isUploadOpen, setIsUploadOpen] = useState(false);
    // Filter images
    const filteredImages = mockGalleryImages.filter(img => {
        const matchesSearch = img.caption?.toLowerCase().includes(searchQuery.toLowerCase()) ||
            img.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
        return matchesSearch;
    });
    const openLightbox = (image, index) => {
        setSelectedImage(image);
        setCurrentImageIndex(index);
        setLightboxOpen(true);
    };
    const navigateLightbox = (direction) => {
        const newIndex = direction === 'prev'
            ? (currentImageIndex - 1 + filteredImages.length) % filteredImages.length
            : (currentImageIndex + 1) % filteredImages.length;
        setCurrentImageIndex(newIndex);
        setSelectedImage(filteredImages[newIndex]);
    };
    return (<div className="space-y-6">
      {/* Header */}
      <div className="glass rounded-2xl px-4 py-3 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div className="flex flex-wrap gap-3 flex-1">
          <div className="relative w-full sm:w-80">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400"/>
            <Input placeholder="Search by caption or tags..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} className="pl-10"/>
          </div>
        </div>
        <Button className="bg-teal-500 hover:bg-teal-600" onClick={() => setIsUploadOpen(true)}>
          <Upload className="w-4 h-4 mr-2"/>
          Upload Images
        </Button>
      </div>

      {/* Masonry Grid */}
      <div className="columns-2 md:columns-3 lg:columns-4 gap-4 space-y-4">
        {filteredImages.map((image, index) => (<div key={image.id} className="break-inside-avoid">
            <div className="glass-card rounded-2xl overflow-hidden p-0 hover-lift relative group cursor-pointer" onClick={() => openLightbox(image, index)}>
              <img src={image.url} alt={image.caption || 'Gallery image'} className="w-full object-cover"/>
            {/* Hover Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-4">
              <p className="text-white font-medium text-sm drop-shadow-sm">{image.caption}</p>
              <p className="text-gray-300 text-xs">{image.clientId && mockClients.find(c => c.id === image.clientId)?.companyName}</p>
              <p className="text-gray-400 text-xs mt-1">{new Date(image.uploadedAt).toLocaleDateString()}</p>
              <div className="flex gap-2 mt-3">
                <Button size="sm" variant="secondary" className="flex-1">
                  <Download className="w-4 h-4 mr-1"/>
                  Download
                </Button>
                <Button size="sm" variant="destructive">
                  <Trash2 className="w-4 h-4"/>
                </Button>
              </div>
            </div>
            </div>
          </div>))}
      </div>

      {filteredImages.length === 0 && (<div className="text-center py-12">
          <Image className="w-16 h-16 mx-auto mb-4 text-gray-300"/>
          <h3 className="text-lg font-medium text-gray-900">No images found</h3>
          <p className="text-gray-500 mt-1">Try adjusting your search</p>
        </div>)}

      {/* Lightbox */}
      {lightboxOpen && selectedImage && (<div className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center">
          <button className="absolute top-4 right-4 text-white p-2 glass-button rounded-xl" onClick={() => setLightboxOpen(false)}>
            <X className="w-6 h-6"/>
          </button>
          
          <button className="absolute left-4 text-white p-2 glass-button rounded-xl" onClick={() => navigateLightbox('prev')}>
            <ChevronLeft className="w-8 h-8"/>
          </button>
          
          <button className="absolute right-4 text-white p-2 glass-button rounded-xl" onClick={() => navigateLightbox('next')}>
            <ChevronRight className="w-8 h-8"/>
          </button>

          <div className="flex gap-6 max-w-6xl mx-auto px-16">
            <img src={selectedImage.url} alt={selectedImage.caption || 'Gallery image'} className="max-h-[80vh] max-w-[60vw] object-contain rounded-2xl"/>
            
            {/* Metadata Panel */}
            <div className="w-80 glass-popover rounded-2xl p-6 text-foreground">
              <h3 className="font-semibold text-lg mb-4">Image Details</h3>
              
              <div className="space-y-4">
                <div>
                  <p className="text-sm text-gray-500">Caption</p>
                  <p className="font-medium">{selectedImage.caption || '-'}</p>
                </div>
                
                <div>
                  <p className="text-sm text-gray-500">Tags</p>
                  <div className="flex flex-wrap gap-1 mt-1">
                    {selectedImage.tags.map((tag, idx) => (<span key={idx} className="glass-badge px-2 py-1 rounded-full text-xs">{tag}</span>))}
                  </div>
                </div>
                
                <div>
                  <p className="text-sm text-gray-500">Uploaded By</p>
                  <p className="font-medium">{selectedImage.uploadedBy}</p>
                </div>
                
                <div>
                  <p className="text-sm text-gray-500">Date</p>
                  <p className="font-medium">{new Date(selectedImage.uploadedAt).toLocaleString()}</p>
                </div>
                
                {selectedImage.jobId && (<div>
                    <p className="text-sm text-gray-500">Job</p>
                    <p className="font-medium">{mockJobs.find(j => j.id === selectedImage.jobId)?.jobId}</p>
                  </div>)}
              </div>
              
              <div className="flex gap-2 mt-6">
                <Button className="flex-1">
                  <Download className="w-4 h-4 mr-2"/>
                  Download
                </Button>
                <Button variant="destructive">
                  <Trash2 className="w-4 h-4"/>
                </Button>
              </div>
            </div>
          </div>
        </div>)}

      {/* Upload Dialog */}
      <Dialog open={isUploadOpen} onOpenChange={setIsUploadOpen}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle>Upload Images</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="glass rounded-2xl border-2 border-dashed border-white/20 p-8 text-center hover:border-teal-500/40 transition-colors">
              <Upload className="w-10 h-10 mx-auto mb-3 text-gray-400"/>
              <p className="text-sm text-gray-600 mb-2">
                Drag and drop images here, or click to browse
              </p>
              <Input type="file" multiple accept="image/*" className="hidden" id="gallery-upload"/>
              <Button type="button" variant="outline" onClick={() => document.getElementById('gallery-upload')?.click()}>
                Browse Files
              </Button>
            </div>
            
            <div className="space-y-2">
              <label className="text-sm font-medium">Link to Job</label>
              <select className="glass-input w-full px-4 py-2 rounded-xl text-sm outline-none">
                <option>Select job (optional)</option>
                {mockJobs.map(job => (<option key={job.id} value={job.id}>{job.jobId} - {job.title}</option>))}
              </select>
            </div>
            
            <div className="space-y-2">
              <label className="text-sm font-medium">Caption / Notes</label>
              <Input placeholder="Add a caption..."/>
            </div>
            
            <div className="space-y-2">
              <label className="text-sm font-medium">Tags</label>
              <Input placeholder="Add tags (comma separated)"/>
            </div>
            
            <div className="flex justify-end gap-3 pt-4">
              <Button variant="outline" onClick={() => setIsUploadOpen(false)}>
                Cancel
              </Button>
              <Button className="bg-teal-500 hover:bg-teal-600">
                Upload
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>);
}
